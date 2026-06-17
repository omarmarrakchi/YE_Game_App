/* ══════════════════════════════════════════════════════════════════
   YE – Le Stagiaire   |   Phaser 3 + EasyStar.js
   ══════════════════════════════════════════════════════════════════ */

// ── BootScene ────────────────────────────────────────────────────────────────
class BootScene extends Phaser.Scene {
    constructor() { super({ key: 'BootScene' }); }

    preload() {
        const W = this.cameras.main.width, H = this.cameras.main.height;
        const cx = W / 2, cy = H / 2;
        this.add.rectangle(0, 0, W, H, 0x0d0d1a).setOrigin(0);
        this.add.text(cx, cy - 60, 'YE',           { fontSize: '52px', fontFamily: 'Arial Black', fill: '#FFD700' }).setOrigin(0.5);
        this.add.text(cx, cy - 10, 'Chargement...', { fontSize: '18px', fill: '#6666aa' }).setOrigin(0.5);
        const bar = this.add.rectangle(cx - 200, cy + 30, 2, 18, 0x5555ff).setOrigin(0, 0.5);
        this.add.rectangle(cx, cy + 30, 404, 22, 0x222244);
        this.load.on('progress', v => bar.setDisplaySize(400 * v, 18));

        this.load.tilemapTiledJSON('map', 'mapV2.tmj');
        this.load.image('spritesheet',         'assets/maps/spritesheet.png');
        this.load.image('blanc',               'assets/maps/blanc.png');
        this.load.image('gris',                'assets/maps/gris.png');
        this.load.image('worker1',             'assets/maps/worker1.png');
        this.load.image('worker2',             'assets/maps/worker2.png');
        this.load.image('worker4',             'assets/maps/worker4.png');
        this.load.image('office-partitions-1', 'assets/maps/office-partitions-1.png');
        this.load.image('office-partitions-2', 'assets/maps/office-partitions-2.png');
        this.load.image('cabinet',             'assets/maps/cabinet.png');
        this.load.image('desk-with-pc',        'assets/maps/desk-with-pc.png');
        this.load.image('boss',                'assets/maps/boss.png');
        this.load.image('desk',                'assets/maps/desk.png');
        this.load.image('plant',               'assets/maps/plant.png');
        this.load.image('telecharagement',     'assets/maps/téléchargement.png');
        this.load.image('téléchargement',      'assets/maps/téléchargement.png');
        this.load.image('coffee-maker',        'assets/maps/coffee-maker.png');
        this.load.image('printer',             'assets/maps/printer.png');
        this.load.image('writing-table',       'assets/maps/writing-table.png');
        this.load.image('stamping-table',      'assets/maps/stamping-table.png');

        this.load.spritesheet('julia_idle',   'assets/jouer1/Julia-Idle.png',        { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('julia_walk_d', 'assets/jouer1/Julia_walk_Foward.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('julia_walk_u', 'assets/jouer1/Julia_walk_Up.png',     { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('julia_walk_l', 'assets/jouer1/Julia_walk_Left.png',   { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('julia_walk_r', 'assets/jouer1/Julia_walk_Rigth.png',  { frameWidth: 64, frameHeight: 64 });
        this.load.image('enemy_d', 'assets/joueur2/finalplayerfrontwalkspritesheet.png');
        this.load.image('enemy_u', 'assets/joueur2/backupwalkspritesheet.png');
        this.load.image('enemy_r', 'assets/joueur2/rightsidewalkspritesheet.png');
    }

    create() { this.scene.start('MenuScene'); }
}

// ── MenuScene ────────────────────────────────────────────────────────────────
class MenuScene extends Phaser.Scene {
    constructor() { super({ key: 'MenuScene' }); }

    create() {
        const W = this.cameras.main.width, H = this.cameras.main.height;
        const cx = W / 2, cy = H / 2;

        // Fond
        this.add.rectangle(0, 0, W, H, 0x0d0d1a).setOrigin(0);
        for (let x = 0; x < W; x += 80) this.add.rectangle(x, 0, 1, H, 0x1a1a3a, 0.5).setOrigin(0);
        for (let y = 0; y < H; y += 80) this.add.rectangle(0, y, W, 1, 0x1a1a3a, 0.5).setOrigin(0);

        // Logo
        this.add.text(cx, 55,  'YE', { fontSize: '46px', fontFamily: 'Arial Black', fill: '#FFD700', stroke: '#886600', strokeThickness: 4 }).setOrigin(0.5);
        this.add.text(cx, 98, 'Y O U N G   E M P L O Y E E S', { fontSize: '11px', fill: '#88884a' }).setOrigin(0.5);
        this.add.rectangle(cx, 118, 340, 2, 0x333355);

        // Titre
        const title = this.add.text(cx, 175, 'LE STAGIAIRE', {
            fontSize: '66px', fontFamily: 'Arial Black', fill: '#ffffff', stroke: '#2222bb', strokeThickness: 8,
        }).setOrigin(0.5);
        this.tweens.add({ targets: title, y: 170, duration: 2800, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
        this.add.text(cx, 230, '-- Survive ta journee de stage --', { fontSize: '17px', fill: '#5555aa' }).setOrigin(0.5);

        // ── Colonne gauche : histoire ───────────────────────────────────
        const lx = 330;
        this.add.rectangle(lx, 390, 560, 190, 0x0d0d2a, 0.9).setStrokeStyle(1, 0x2222aa);
        this.add.text(lx, 390, [
            "Tu viens d'arriver en stage chez YE...",
            'Ton encadrant veut te confier du travail. FUIS !',
            '',
            'Ramasse les cafes, maintiens ESPACE pour sprinter.',
            "Si un encadrant te rattrape... stage termine.",
        ].join('\n'), { fontSize: '15px', fill: '#aaaacc', align: 'center', lineSpacing: 6 }).setOrigin(0.5);

        // ── Colonne droite : leaderboard ────────────────────────────────
        const rx = 970;
        this.add.rectangle(rx, 390, 500, 190, 0x0a0a1a, 0.9).setStrokeStyle(1, 0xaa8833);
        this.add.text(rx, 302, 'MEILLEURS SCORES', {
            fontSize: '16px', fontFamily: 'Arial Black', fill: '#ffcc44',
            stroke: '#000', strokeThickness: 3,
        }).setOrigin(0.5);

        // Lignes placeholder
        this.leaderRows = [];
        for (let i = 0; i < 5; i++) {
            const row = this.add.text(rx, 322 + i * 30, `${i + 1}.  ---`, {
                fontSize: '16px', fontFamily: 'Arial', fill: '#555566',
            }).setOrigin(0.5);
            this.leaderRows.push(row);
        }
        this.loadLeaderboard();

        // ── Saisie du nom + démarrage ───────────────────────────────────
        this.add.text(cx, 605, 'Deplacement : Fleches / WASD / ZQSD   |   Sprint : ESPACE', {
            fontSize: '13px', fill: '#444466',
        }).setOrigin(0.5);

        // Overlay HTML : positionné exactement sur le canvas (canvas y≈520)
        const overlay = document.createElement('div');
        overlay.id = 'ye-menu-overlay';
        overlay.innerHTML = `
<div id="ye-menu-form" style="display:flex;flex-direction:column;align-items:center;gap:8px;">
  <p style="color:#888899;font-size:13px;font-family:Arial;margin:0;">Entrez votre nom pour le classement :</p>
  <div style="display:flex;gap:8px;align-items:center;">
    <input id="menuNameInput" type="text" maxlength="20" placeholder="Votre nom..."
      autofocus
      style="font-size:16px;padding:8px 14px;background:#0a0a22;color:#fff;
             border:2px solid #2222aa;border-radius:5px;width:210px;outline:none;font-family:Arial;">
    <button id="menuStartBtn"
      style="font-size:16px;padding:8px 20px;background:#111133;color:#ffff33;
             border:2px solid #4444aa;border-radius:5px;cursor:pointer;font-family:Arial Black;">
      JOUER
    </button>
  </div>
  <p style="color:#333355;font-size:11px;font-family:Arial;margin:0;">ESPACE / ENTREE pour jouer sans enregistrer</p>
</div>`;
        overlay.style.cssText = 'position:fixed;z-index:9999;pointer-events:auto;transform:translate(-50%,-50%);';
        document.body.appendChild(overlay);

        // Positionne le formulaire au bon endroit sur le canvas (entre les panneaux et les contrôles)
        const placeOverlay = () => {
            const cvs = document.querySelector('canvas');
            if (!cvs) return;
            const r = cvs.getBoundingClientRect();
            overlay.style.left = (r.left + r.width / 2) + 'px';
            overlay.style.top  = (r.top  + (568 / 720) * r.height) + 'px';
        };
        placeOverlay();
        window.addEventListener('resize', placeOverlay);

        const removeOverlay = () => {
            window.removeEventListener('resize', placeOverlay);
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        };

        const startGame = (name) => {
            window.playerName = name || null;
            removeOverlay();
            this.cameras.main.fade(350, 0, 0, 0);
            this.time.delayedCall(350, () => this.scene.start('GameScene'));
        };

        document.getElementById('menuStartBtn').addEventListener('click', () => {
            startGame(document.getElementById('menuNameInput').value.trim() || null);
        });
        document.getElementById('menuNameInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') startGame(document.getElementById('menuNameInput').value.trim() || null);
            e.stopPropagation();
        });

        this.input.keyboard.once('keydown-ENTER', () => {
            if (document.activeElement && document.activeElement.id === 'menuNameInput') return;
            startGame(null);
        });
        this.input.keyboard.once('keydown-SPACE', () => {
            if (document.activeElement && document.activeElement.id === 'menuNameInput') return;
            startGame(null);
        });

        this.events.once('shutdown', removeOverlay);
        this.events.once('destroy',  removeOverlay);
    }

    loadLeaderboard() {
        fetch('/api/scores')
            .then(r => r.json())
            .then(scores => {
                scores.forEach((s, i) => {
                    const medal = i === 0 ? '1.' : i === 1 ? '2.' : i === 2 ? '3.' : `${i + 1}.`;
                    const color = i === 0 ? '#ffd700' : i === 1 ? '#cccccc' : i === 2 ? '#cc8844' : '#888899';
                    this.leaderRows[i]
                        .setText(`${medal}  ${s.name}  —  ${s.score}s`)
                        .setStyle({ fill: color, fontFamily: 'Arial Black', fontSize: '15px' });
                });
            })
            .catch(() => {
                this.leaderRows[0].setText('Impossible de charger').setStyle({ fill: '#aa3333', fontSize: '13px' });
            });
    }
}

// ── GameScene ────────────────────────────────────────────────────────────────
class GameScene extends Phaser.Scene {
    constructor() { super({ key: 'GameScene' }); }

    buildEnemyFrames() {
        this._defFrames('enemy_d', [63, 196, 328.5, 461.5, 595, 728.5, 861.5], 51, 64);
        this._defFrames('enemy_u', [31, 100, 169.5, 238.5, 307, 376, 444.5, 513.5], 49, 64);
        this._defFrames('enemy_r', [32.5, 106.5, 180.5, 254.5, 328.5, 402.5, 476.5, 550.5], 44, 64);
    }

    _defFrames(key, centers, fw, h) {
        const tex = this.textures.get(key);
        if (tex.has(0)) return;
        const half = fw / 2;
        centers.forEach((cx, i) => tex.add(i, 0, Math.round(cx - half), 0, fw, h));
    }

    createAnimations() {
        const c = cfg => { if (!this.anims.exists(cfg.key)) this.anims.create(cfg); };
        const n = (k, s, e) => this.anims.generateFrameNumbers(k, { start: s, end: e });
        c({ key: 'idle',         frames: n('julia_idle',   0, 3), frameRate: 4, repeat: -1 });
        c({ key: 'walk_d',       frames: n('julia_walk_d', 0, 3), frameRate: 8, repeat: -1 });
        c({ key: 'walk_u',       frames: n('julia_walk_u', 0, 3), frameRate: 8, repeat: -1 });
        c({ key: 'walk_l',       frames: n('julia_walk_l', 0, 3), frameRate: 8, repeat: -1 });
        c({ key: 'walk_r',       frames: n('julia_walk_r', 0, 3), frameRate: 8, repeat: -1 });
        c({ key: 'enemy_walk_d', frames: n('enemy_d', 0, 6),      frameRate: 8, repeat: -1 });
        c({ key: 'enemy_walk_u', frames: n('enemy_u', 0, 7),      frameRate: 8, repeat: -1 });
        c({ key: 'enemy_walk_r', frames: n('enemy_r', 0, 7),      frameRate: 8, repeat: -1 });
    }

    buildPathGrid(map, wl, ol) {
        const grid = [];
        for (let y = 0; y < map.height; y++) {
            grid[y] = [];
            for (let x = 0; x < map.width; x++)
                grid[y][x] = (wl.getTileAt(x, y) || ol.getTileAt(x, y)) ? 1 : 0;
        }
        return grid;
    }

    create() {
        this.gameOver    = false;
        this.score       = 0;
        this.waveNum     = 0;
        this.enemies     = [];
        this.coffeeLevel = 0;

        this.buildEnemyFrames();
        this.createAnimations();

        // Frame tasse dans spritesheet.png (x=0, y=32, 32x32)
        const shtex = this.textures.get('spritesheet');
        if (!shtex.has('coffee')) shtex.add('coffee', 0, 0, 32, 32, 32);

        // Map
        const map = this.make.tilemap({ key: 'map' });
        const ts  = [
            map.addTilesetImage('spritesheet',         'spritesheet'),
            map.addTilesetImage('blanc',               'blanc'),
            map.addTilesetImage('gris',                'gris'),
            map.addTilesetImage('worker1',             'worker1'),
            map.addTilesetImage('worker2',             'worker2'),
            map.addTilesetImage('worker4',             'worker4'),
            map.addTilesetImage('office-partitions-1', 'office-partitions-1'),
            map.addTilesetImage('office-partitions-2', 'office-partitions-2'),
            map.addTilesetImage('cabinet',             'cabinet'),
            map.addTilesetImage('desk-with-pc',        'desk-with-pc'),
            map.addTilesetImage('boss',                'boss'),
            map.addTilesetImage('desk',                'desk'),
            map.addTilesetImage('plant',               'plant'),
            map.addTilesetImage('téléchargement',      'téléchargement'),
            map.addTilesetImage('coffee-maker',        'coffee-maker'),
            map.addTilesetImage('printer',             'printer'),
            map.addTilesetImage('writing-table',       'writing-table'),
            map.addTilesetImage('stamping-table',      'stamping-table'),
        ];
        map.createLayer('ground',   ts, 0, 0);
        this.wallsLayer   = map.createLayer('walls',    ts, 0, 0);
        this.objectsLayer = map.createLayer('objects',  ts, 0, 0);
        this.peopleLayer  = map.createLayer('peapoles', ts, 0, 0);
        this.wallsLayer.setCollisionByExclusion([-1]);
        this.objectsLayer.setCollisionByExclusion([-1]);
        this.peopleLayer.setCollisionByExclusion([-1]);

        // A*
        this.grid = this.buildPathGrid(map, this.wallsLayer, this.objectsLayer);
        this.easystar = new EasyStar.js();
        this.easystar.setGrid(this.grid);
        this.easystar.setAcceptableTiles([0]);
        this.easystar.enableDiagonals();
        this.easystar.disableCornerCutting();
        this.easystar.setIterationsPerCalculation(10000);

        // Joueur
        this.player = this.physics.add.sprite(38 * 32, 38 * 32, 'julia_idle');
        this.player.setDepth(10).setScale(1).setCollideWorldBounds(true);
        this.player.body.setSize(20, 20).setOffset(6, 6);
        this.player.play('idle');
        this.lastDir = 'idle';
        this.physics.add.collider(this.player, this.wallsLayer);
        this.physics.add.collider(this.player, this.objectsLayer);
        this.physics.add.collider(this.player, this.peopleLayer);

        // Ennemis
        this.enemyGroup = this.physics.add.group();
        this.physics.add.collider(this.enemyGroup, this.wallsLayer);
        this.physics.add.collider(this.enemyGroup, this.objectsLayer);
        this.physics.add.overlap(this.player, this.enemyGroup, this.onCaught, null, this);

        // Cafes
        this.coffees = this.physics.add.staticGroup();
        this.physics.add.overlap(this.player, this.coffees, this.collectCoffee, null, this);

        // Camera
        this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        this.cameras.main.fadeIn(600);

        // Controles
        this.cursors  = this.input.keyboard.createCursorKeys();
        this.keyW     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyA     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyS     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keyZ     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.keyQ     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.sprintReady = false;
        this.time.delayedCall(800, () => { this.sprintReady = true; });

        // ── HUD ──────────────────────────────────────────────────────────
        const W = this.cameras.main.width;
        const hud = { fontFamily: 'Arial Black', stroke: '#000000', strokeThickness: 4,
                      backgroundColor: '#00000088', padding: { x: 10, y: 6 } };

        // Temps + encadrants : TOP DROITE
        this.scoreText = this.add.text(W - 16, 16, '0s', {
            ...hud, fontSize: '22px', fill: '#ffffff',
        }).setScrollFactor(0).setDepth(50).setOrigin(1, 0);

        this.waveText = this.add.text(W - 16, 58, '1 encadrant', {
            ...hud, fontSize: '18px', fill: '#ffbb44',
        }).setScrollFactor(0).setDepth(50).setOrigin(1, 0);

        // Jauge cafe : TOP GAUCHE
        this.buildCoffeeHUD();

        // Timers
        this.time.addEvent({
            delay: 1000, loop: true,
            callback: () => { if (!this.gameOver) { this.score++; this.scoreText.setText(`${this.score}s`); } },
        });

        this._showIntro();
        this.time.delayedCall(2500, () => { if (!this.gameOver) this.spawnWave(); });
        this.time.delayedCall(5000, () => { if (!this.gameOver) this.spawnCoffee(); });
        this.scheduleCoffeeSpawn();
    }

    // ── Jauge cafe (top-gauche) ───────────────────────────────────────────────
    buildCoffeeHUD() {
        // Fond du panneau
        this.add.rectangle(8, 8, 218, 50, 0x000000, 0.75)
            .setScrollFactor(0).setDepth(50).setOrigin(0).setStrokeStyle(1, 0x553322);

        // 5 cases (sans label)
        this.coffeeBars = [];
        for (let i = 0; i < 5; i++) {
            this.add.rectangle(37 + i * 40, 33, 32, 22, 0x1a0a00)
                .setScrollFactor(0).setDepth(51).setStrokeStyle(1, 0x553322);
            const fill = this.add.rectangle(37 + i * 40, 33, 32, 22, 0xc87941)
                .setScrollFactor(0).setDepth(52).setAlpha(0);
            this.coffeeBars.push(fill);
        }

        // Hint
        this.add.text(8, 62, 'ESPACE - Sprint (consomme du cafe)', {
            fontSize: '11px', fill: '#554433',
        }).setScrollFactor(0).setDepth(51);
    }

    updateCoffeeHUD() {
        for (let i = 0; i < 5; i++) {
            const fill = Phaser.Math.Clamp(this.coffeeLevel - i, 0, 1);
            this.coffeeBars[i].setAlpha(fill);
            this.coffeeBars[i].setFillStyle(fill > 0.5 ? 0xc87941 : 0x6b3010);
        }
    }

    // ── Tasses de cafe ────────────────────────────────────────────────────────
    spawnCoffee() {
        if (this.gameOver || this.coffees.getLength() >= 4) return;
        const tile = this.findItemTile();
        if (!tile) return;

        const x = tile.x * 32 + 16, y = tile.y * 32 + 16;
        const cup = this.coffees.create(x, y, 'spritesheet', 'coffee');
        cup.setDepth(6).setScale(0).refreshBody();

        // Pop-in, puis pulsation une fois arrive a taille finale
        this.tweens.add({
            targets: cup, scaleX: 2, scaleY: 2, duration: 400, ease: 'Back.Out',
            onComplete: () => {
                this.tweens.add({
                    targets: cup, scaleX: 2.2, scaleY: 2.2,
                    duration: 700, yoyo: true, repeat: -1, ease: 'Sine.InOut',
                });
            },
        });
    }

    findItemTile() {
        const px = Math.floor(this.player.x / 32), py = Math.floor(this.player.y / 32);
        const candidates = [];
        for (let y = 1; y < this.grid.length - 1; y++)
            for (let x = 1; x < this.grid[y].length - 1; x++)
                if (this.grid[y][x] === 0 && Math.abs(x - px) + Math.abs(y - py) >= 5)
                    candidates.push({ x, y });
        if (!candidates.length) return null;
        return candidates[Phaser.Math.Between(0, candidates.length - 1)];
    }

    scheduleCoffeeSpawn() {
        const interval = Math.max(8000, 20000 - this.waveNum * 2000);
        this.time.delayedCall(interval, () => {
            if (!this.gameOver) { this.spawnCoffee(); this.scheduleCoffeeSpawn(); }
        });
    }

    collectCoffee(player, cup) {
        if (!cup.active) return;
        cup.setActive(false).setVisible(false);
        this.tweens.add({
            targets: cup, scaleX: 3, scaleY: 3, alpha: 0, duration: 250,
            onComplete: () => cup.destroy(),
        });

        const txt = this.add.text(player.x, player.y - 20, '+CAFE', {
            fontSize: '22px', fontFamily: 'Arial Black',
            fill: '#ffcc44', stroke: '#000000', strokeThickness: 4,
        }).setDepth(70);
        this.tweens.add({
            targets: txt, y: player.y - 65, alpha: 0, duration: 800, ease: 'Cubic.Out',
            onComplete: () => txt.destroy(),
        });

        this.coffeeLevel = Math.min(5, this.coffeeLevel + 1);
        this.updateCoffeeHUD();
        this.player.setTint(0xffdd66);
        this.time.delayedCall(300, () => this.player.clearTint());
    }

    // ── Vagues ───────────────────────────────────────────────────────────────
    _showIntro() {
        const cx = this.cameras.main.width / 2, cy = this.cameras.main.height / 2;
        const t1 = this.add.text(cx, cy - 30, 'Ton encadrant te cherche...', {
            fontSize: '28px', fontFamily: 'Arial Black', fill: '#ffaa44',
            stroke: '#000', strokeThickness: 5, backgroundColor: '#00000099', padding: { x: 20, y: 12 },
        }).setOrigin(0.5).setScrollFactor(0).setDepth(60).setAlpha(0);
        const t2 = this.add.text(cx, cy + 30, 'FUIS !', {
            fontSize: '52px', fontFamily: 'Arial Black', fill: '#ff3333', stroke: '#000', strokeThickness: 7,
        }).setOrigin(0.5).setScrollFactor(0).setDepth(60).setAlpha(0);
        this.tweens.add({
            targets: [t1, t2], alpha: 1, duration: 400,
            onComplete: () => this.time.delayedCall(1600, () => {
                this.tweens.add({ targets: [t1, t2], alpha: 0, duration: 400, onComplete: () => { t1.destroy(); t2.destroy(); } });
            }),
        });
    }

    spawnWave() {
        this.waveNum++;
        const speed = Math.min(200, 110 + (this.waveNum - 1) * 8);
        this.spawnEnemy(speed);
        const nb = this.enemies.length;
        this.waveText.setText(`${nb} encadrant${nb > 1 ? 's' : ''}`);
        if (this.waveNum > 1) this.showWaveBanner(this.waveNum);
        const nextIn = Math.max(7000, 15000 - (this.waveNum - 1) * 1200);
        this.time.delayedCall(nextIn, () => { if (!this.gameOver) this.spawnWave(); });
    }

    spawnEnemy(speed) {
        const tile = this.findSpawnTile();
        if (!tile) return;
        const sx = tile.x * 32 + 16, sy = tile.y * 32 + 16;
        const sprite = this.physics.add.sprite(sx, sy, 'enemy_d', 0);
        sprite.setDepth(10).setScale(0).setCollideWorldBounds(true);
        this.enemyGroup.add(sprite);
        sprite.play('enemy_walk_d');
        this.tweens.add({ targets: sprite, scaleX: 0.75, scaleY: 0.75, duration: 550, ease: 'Back.Out' });
        const ring = this.add.circle(sx, sy, 24, 0xff2222, 0.75).setDepth(9);
        this.tweens.add({ targets: ring, scaleX: 4, scaleY: 4, alpha: 0, duration: 600, ease: 'Cubic.Out', onComplete: () => ring.destroy() });
        this.enemies.push({ sprite, speed, path: [], pathIndex: 0, pathCooldown: this.enemies.length * 130, lastAnim: 'enemy_walk_d', flip: false });
    }

    findSpawnTile() {
        const px = Math.floor(this.player.x / 32), py = Math.floor(this.player.y / 32);
        const candidates = [];
        for (let y = 1; y < this.grid.length - 1; y++)
            for (let x = 1; x < this.grid[y].length - 1; x++)
                if (this.grid[y][x] === 0 && Math.abs(x - px) + Math.abs(y - py) >= 20)
                    candidates.push({ x, y, d: Math.abs(x - px) + Math.abs(y - py) });
        if (!candidates.length) return null;
        candidates.sort((a, b) => b.d - a.d);
        return candidates[Phaser.Math.Between(0, Math.min(49, candidates.length - 1))];
    }

    showWaveBanner(num) {
        const cx = this.cameras.main.width / 2, cy = this.cameras.main.height / 2;
        const msgs = ['', '', 'Un nouvel encadrant arrive !', 'Encore un ! Depeche-toi !', 'ILS SONT PARTOUT !'];
        const msg  = num < msgs.length ? msgs[num] : `Encadrant n${num} en approche !`;
        const txt  = this.add.text(cx, cy + 110, msg, {
            fontSize: '26px', fontFamily: 'Arial Black',
            fill: '#ff3333', stroke: '#000000', strokeThickness: 5,
            backgroundColor: '#00000099', padding: { x: 18, y: 10 },
        }).setOrigin(0.5).setScrollFactor(0).setDepth(60).setAlpha(0);
        this.tweens.add({
            targets: txt, alpha: 1, y: cy + 90, duration: 350, ease: 'Back.Out',
            onComplete: () => this.time.delayedCall(1800, () => {
                this.tweens.add({ targets: txt, alpha: 0, y: cy + 70, duration: 300, onComplete: () => txt.destroy() });
            }),
        });
        this.cameras.main.shake(250, 0.006);
    }

    onCaught() {
        if (this.gameOver) return;
        this.gameOver = true;
        this.enemies.forEach(e => { e.sprite.body.setVelocity(0); e.sprite.anims.stop(); });
        this.player.body.setVelocity(0);
        this.player.anims.stop();
        this.cameras.main.flash(180, 255, 0, 0);
        this.cameras.main.shake(500, 0.022);
        this.tweens.add({ targets: this.player, alpha: 0, scaleX: 0, scaleY: 0, duration: 500, ease: 'Back.In' });
        this.time.delayedCall(1100, () => {
            this.cameras.main.fade(450, 0, 0, 0);
            this.time.delayedCall(450, () => this.scene.start('GameOverScene', { score: this.score, wave: this.waveNum }));
        });
    }

    recalcPath(enemy) {
        const ex = Math.floor(enemy.sprite.x / 32), ey = Math.floor(enemy.sprite.y / 32);
        const px = Math.floor(this.player.x  / 32), py = Math.floor(this.player.y  / 32);
        if (ex === px && ey === py) return;
        this.easystar.findPath(ex, ey, px, py, path => {
            if (path && path.length > 1) { enemy.path = path; enemy.pathIndex = 1; }
        });
        this.easystar.calculate();
    }

    updateEnemies(delta) {
        for (const enemy of this.enemies) {
            enemy.pathCooldown -= delta;
            if (enemy.pathCooldown <= 0) { enemy.pathCooldown = 400; this.recalcPath(enemy); }
            if (!enemy.path || enemy.pathIndex >= enemy.path.length) { enemy.sprite.body.setVelocity(0); continue; }

            const node = enemy.path[enemy.pathIndex];
            const tx = node.x * 32 + 16, ty = node.y * 32 + 16;
            const dx = tx - enemy.sprite.x, dy = ty - enemy.sprite.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 4) { enemy.pathIndex++; continue; }

            enemy.sprite.body.setVelocity((dx / dist) * enemy.speed, (dy / dist) * enemy.speed);

            let animKey, flip;
            if (Math.abs(dx) >= Math.abs(dy)) { animKey = 'enemy_walk_r'; flip = dx < 0; }
            else { animKey = dy > 0 ? 'enemy_walk_d' : 'enemy_walk_u'; flip = false; }

            if (enemy.lastAnim !== animKey) {
                enemy.lastAnim = animKey;
                enemy.sprite.play(animKey);
                const bw = 18, bh = 18;
                enemy.sprite.body.setSize(bw, bh).setOffset(
                    (enemy.sprite.displayWidth - bw) / 2, (enemy.sprite.displayHeight - bh) / 2
                );
            }
            if (enemy.flip !== flip) { enemy.flip = flip; enemy.sprite.setFlipX(flip); }
        }
    }

    playAnim(key, scale) {
        if (this.lastDir === key) return;
        this.lastDir = key;
        this.player.setScale(scale);
        const s = 20;
        this.player.body.setSize(s, s).setOffset(
            (this.player.displayWidth - s) / 2, (this.player.displayHeight - s) / 2
        );
        this.player.play(key);
    }

    update(time, delta) {
        if (this.gameOver) return;

        const { cursors } = this;
        const goLeft  = cursors.left.isDown  || this.keyA.isDown || this.keyQ.isDown;
        const goRight = cursors.right.isDown || this.keyD.isDown;
        const goUp    = cursors.up.isDown    || this.keyW.isDown || this.keyZ.isDown;
        const goDown  = cursors.down.isDown  || this.keyS.isDown;

        const isSprinting = this.sprintReady && this.keySpace.isDown && this.coffeeLevel > 0;
        if (isSprinting) {
            this.coffeeLevel = Math.max(0, this.coffeeLevel - delta / 1200);
            this.updateCoffeeHUD();
            this.player.setTint(0xffee66);
        } else {
            this.player.clearTint();
        }
        const SPEED = isSprinting ? 260 : 150;

        this.player.body.setVelocity(0);
        if (goLeft)  this.player.body.setVelocityX(-SPEED);
        if (goRight) this.player.body.setVelocityX(SPEED);
        if (goUp)    this.player.body.setVelocityY(-SPEED);
        if (goDown)  this.player.body.setVelocityY(SPEED);
        if ((goLeft || goRight) && (goUp || goDown)) this.player.body.velocity.normalize().scale(SPEED);

        if      (goLeft)  this.playAnim('walk_l', 1);
        else if (goRight) this.playAnim('walk_r', 1);
        else if (goUp)    this.playAnim('walk_u', 1);
        else if (goDown)  this.playAnim('walk_d', 1);
        else              this.playAnim('idle',   1);

        this.updateEnemies(delta);
    }
}

// ── GameOverScene ─────────────────────────────────────────────────────────────
class GameOverScene extends Phaser.Scene {
    constructor() { super({ key: 'GameOverScene' }); }
    init(data) { this.finalScore = data.score || 0; this.finalWave = data.wave || 1; }

    create() {
        const W = this.cameras.main.width, H = this.cameras.main.height;
        const cx = W / 2, cy = H / 2;

        const best    = parseInt(localStorage.getItem('ye_highscore') || '0');
        const isNewHR = this.finalScore > best;
        if (isNewHR) localStorage.setItem('ye_highscore', String(this.finalScore));

        this.add.rectangle(0, 0, W, H, 0x0d0000).setOrigin(0);
        for (let y = 0; y < H; y += 5) this.add.rectangle(0, y, W, 1, 0x000000, 0.25).setOrigin(0);

        const caught = this.add.text(cx, cy - 210, 'RATTRAPE !', {
            fontSize: '86px', fontFamily: 'Arial Black', fill: '#ff1111', stroke: '#660000', strokeThickness: 10,
        }).setOrigin(0.5).setAlpha(0).setScale(0.4);
        this.tweens.add({ targets: caught, alpha: 1, scaleX: 1, scaleY: 1, duration: 600, ease: 'Back.Out' });

        const flavors = [
            'Le rapport etait urgent...', 'La reunion de 9h etait obligatoire.',
            'Ton encadrant est implacable.', 'Tu devais finir le PowerPoint.',
            'La pause cafe na pas suffi.',
        ];
        this.add.text(cx, cy - 125, flavors[Phaser.Math.Between(0, flavors.length - 1)], {
            fontSize: '19px', fill: '#ff5555',
        }).setOrigin(0.5);

        // Panneau score
        this.add.rectangle(cx, cy - 20, 500, 150, 0x1a0000, 0.9).setStrokeStyle(2, 0x440000);
        this.add.text(cx, cy - 70, 'Temps survecu', { fontSize: '15px', fill: '#775555' }).setOrigin(0.5);
        this.add.text(cx, cy - 28, `${this.finalScore}s`, {
            fontSize: '56px', fontFamily: 'Arial Black', fill: '#ffffff',
        }).setOrigin(0.5);
        this.add.text(cx, cy + 28, `${this.finalWave} encadrant${this.finalWave > 1 ? 's' : ''} envoye${this.finalWave > 1 ? 's' : ''}`, {
            fontSize: '15px', fill: '#ff8855',
        }).setOrigin(0.5);

        if (isNewHR) {
            const hs = this.add.text(cx, cy + 75, 'NOUVEAU RECORD !', {
                fontSize: '24px', fontFamily: 'Arial Black', fill: '#ffd700', stroke: '#885500', strokeThickness: 4,
            }).setOrigin(0.5);
            this.tweens.add({ targets: hs, scaleX: 1.07, scaleY: 1.07, duration: 500, yoyo: true, repeat: -1 });
        } else {
            this.add.text(cx, cy + 75, `Record : ${best}s`, { fontSize: '15px', fill: '#555533' }).setOrigin(0.5);
        }

        // Auto-sauvegarde avec le nom saisi sur le menu
        const feedbackTxt = this.add.text(cx, cy + 118, '', {
            fontSize: '15px', fontFamily: 'Arial Black', fill: '#44ff88',
            stroke: '#000', strokeThickness: 3,
        }).setOrigin(0.5);

        const pName = window.playerName;
        if (pName) {
            feedbackTxt.setText('Sauvegarde...').setStyle({ fill: '#555577' });
            fetch('/api/scores', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({ name: pName, score: this.finalScore }),
            })
            .then(r => r.json())
            .then(data => {
                if (data.saved) {
                    feedbackTxt.setText(`Score enregistre pour ${pName} !`).setStyle({ fill: '#44ff88' });
                } else {
                    feedbackTxt.setText('Votre record actuel est deja meilleur').setStyle({ fill: '#ffaa33' });
                }
            })
            .catch(() => {
                feedbackTxt.setText('Erreur de sauvegarde').setStyle({ fill: '#ff4444' });
            });
        }

        // Navigation
        const restart = this.add.text(cx, cy + 175, 'ENTREE / ESPACE - Rejouer', {
            fontSize: '20px', fontFamily: 'Arial Black', fill: '#ffff33',
        }).setOrigin(0.5);
        this.tweens.add({ targets: restart, alpha: 0.15, duration: 600, yoyo: true, repeat: -1 });
        this.add.text(cx, cy + 218, 'M - Menu principal', { fontSize: '13px', fill: '#444444' }).setOrigin(0.5);

        this.input.keyboard.once('keydown-ENTER', () => {
            this.cameras.main.fade(300, 0, 0, 0);
            this.time.delayedCall(300, () => this.scene.start('GameScene'));
        });
        this.input.keyboard.once('keydown-SPACE', () => {
            this.cameras.main.fade(300, 0, 0, 0);
            this.time.delayedCall(300, () => this.scene.start('GameScene'));
        });
        this.input.keyboard.once('keydown-M', () => {
            this.cameras.main.fade(300, 0, 0, 0);
            this.time.delayedCall(300, () => this.scene.start('MenuScene'));
        });
    }
}

// ── Config ───────────────────────────────────────────────────────────────────
const config = {
    type: Phaser.AUTO,
    width: 1280, height: 720,
    backgroundColor: '#0d0d1a',
    dom: { createContainer: true },
    physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
    scene: [BootScene, MenuScene, GameScene, GameOverScene],
};
new Phaser.Game(config);
