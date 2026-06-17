const express  = require('express');
const path     = require('path');
const Database = require('better-sqlite3');

const app  = express();
const PORT = process.env.PORT || 3000;

// Base de données SQLite
const db = new Database(path.join(__dirname, 'scores.db'));
db.exec(`
    CREATE TABLE IF NOT EXISTS scores (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        name       TEXT    UNIQUE NOT NULL COLLATE NOCASE,
        score      INTEGER NOT NULL,
        updated_at TEXT    DEFAULT (datetime('now'))
    )
`);

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// GET  — top 5 scores
app.get('/api/scores', (req, res) => {
    try {
        const rows = db.prepare(
            'SELECT name, score FROM scores ORDER BY score DESC LIMIT 5'
        ).all();
        res.json(rows);
    } catch (e) {
        res.status(500).json({ error: 'DB error' });
    }
});

// POST — enregistrer / mettre à jour un score
app.post('/api/scores', (req, res) => {
    const { name, score } = req.body;
    if (!name || typeof score !== 'number' || score < 0)
        return res.status(400).json({ error: 'Données invalides' });

    const nom = String(name).trim().slice(0, 20);
    if (!nom) return res.status(400).json({ error: 'Nom requis' });

    try {
        const existing = db
            .prepare('SELECT score FROM scores WHERE name = ? COLLATE NOCASE')
            .get(nom);

        if (existing) {
            if (score > existing.score) {
                db.prepare(
                    "UPDATE scores SET score = ?, updated_at = datetime('now') WHERE name = ? COLLATE NOCASE"
                ).run(score, nom);
                res.json({ saved: true, improved: true });
            } else {
                res.json({ saved: false, improved: false });
            }
        } else {
            db.prepare('INSERT INTO scores (name, score) VALUES (?, ?)').run(nom, score);
            res.json({ saved: true, improved: true });
        }
    } catch (e) {
        res.status(500).json({ error: 'DB error' });
    }
});

app.listen(PORT, () =>
    console.log(`\n  Jeu disponible sur -> http://localhost:${PORT}\n`)
);
