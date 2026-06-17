require('dotenv').config();
const express = require('express');
const path    = require('path');
const { Pool } = require('pg');

const app  = express();
const PORT = process.env.PORT || 3000;

// Connexion PostgreSQL via variables d'environnement
// En local  : DATABASE_URL=postgresql://user:pass@localhost:5432/ye_scores
// En K8s    : injecter DATABASE_URL via Secret ou env dans le Deployment
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

// Création de la table au démarrage
pool.query(`
    CREATE TABLE IF NOT EXISTS scores (
        id         SERIAL PRIMARY KEY,
        name       TEXT    UNIQUE NOT NULL,
        score      INTEGER NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`).then(() => {
    console.log('  Base de donnees prete.');
}).catch(err => {
    console.error('  Erreur creation table :', err.message);
});

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Liveness / Readiness probe pour K8s
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok' });
    } catch (e) {
        res.status(503).json({ status: 'error', message: e.message });
    }
});

// GET — top 5 scores
app.get('/api/scores', async (req, res) => {
    try {
        const { rows } = await pool.query(
            'SELECT name, score FROM scores ORDER BY score DESC LIMIT 5'
        );
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'DB error' });
    }
});

// POST — enregistrer / mettre à jour un score
app.post('/api/scores', async (req, res) => {
    const { name, score } = req.body;
    if (!name || typeof score !== 'number' || score < 0)
        return res.status(400).json({ error: 'Données invalides' });

    const nom = String(name).trim().slice(0, 20);
    if (!nom) return res.status(400).json({ error: 'Nom requis' });

    try {
        const { rows } = await pool.query(
            'SELECT score FROM scores WHERE LOWER(name) = LOWER($1)',
            [nom]
        );

        if (rows.length > 0) {
            if (score > rows[0].score) {
                await pool.query(
                    "UPDATE scores SET score = $1, updated_at = NOW() WHERE LOWER(name) = LOWER($2)",
                    [score, nom]
                );
                res.json({ saved: true, improved: true });
            } else {
                res.json({ saved: false, improved: false });
            }
        } else {
            await pool.query(
                'INSERT INTO scores (name, score) VALUES ($1, $2)',
                [nom, score]
            );
            res.json({ saved: true, improved: true });
        }
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'DB error' });
    }
});

app.listen(PORT, () =>
    console.log(`\n  Jeu disponible sur -> http://localhost:${PORT}\n`)
);
