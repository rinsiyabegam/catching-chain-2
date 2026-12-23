import { Player, FallingItem, Particle } from './entities.js';
import { InputHandler } from './input.js';
import { Renderer } from './renderer.js';

export class Game {
  constructor(canvas, config, ui) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.config = config;
    this.ui = ui;

    this.input = new InputHandler(canvas);
    this.renderer = new Renderer(this.ctx, config);
    this.player = new Player(config);

    this.mode = 'menu';
    this.items = [];
    this.particles = [];
    this.score = 0;
    this.chain = 1;
    this.bestChain = 1;
    this.lives = config.startingLives;
    this.elapsed = 0;
    this.spawnTimer = 0;
    this.lastTime = 0;
    this.bestScore = Number(localStorage.getItem(config.storageKey) || 0);
    this.rafId = null;

    this.loop = this.loop.bind(this);
    this.syncUI();
  }

  start() {
    this.mode = 'playing';
    this.items = [];
    this.particles = [];
    this.score = 0;
    this.chain = 1;
    this.bestChain = 1;
    this.lives = this.config.startingLives;
    this.elapsed = 0;
    this.spawnTimer = 0.4;
    this.player.reset();
    this.lastTime = performance.now();

    this.ui.showMenu(false);
    this.ui.showGameOver(false);
    this.syncUI();

    if (this.rafId === null) {
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  spawnItem() {
    const { minRadius, maxRadius, baseSpeed, speedRampPerSecond, colors } = this.config.items;
    const radius = minRadius + Math.random() * (maxRadius - minRadius);
    const x = radius + Math.random() * (this.config.width - radius * 2);
    const speed = baseSpeed + this.elapsed * speedRampPerSecond + Math.random() * 45;
    const color = colors[Math.floor(Math.random() * colors.length)];

    this.items.push(new FallingItem(x, -radius, radius, speed, color));
  }

  spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i += 1) {
      this.particles.push(new Particle(x, y, color));
    }
  }

  isCaught(item) {
    const closestX = Math.max(this.player.x, Math.min(item.x, this.player.x + this.player.width));
    const closestY = Math.max(this.player.y, Math.min(item.y, this.player.y + this.player.height));
    const dx = item.x - closestX;
    const dy = item.y - closestY;
    return dx * dx + dy * dy <= item.radius * item.radius;
  }

  update(dt) {
    if (this.mode !== 'playing') return;

    this.elapsed += dt;
    this.player.update(dt, this.input);

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnItem();
      const { baseSpawnInterval, minSpawnInterval, spawnRampPerSecond } = this.config.items;
      this.spawnTimer = Math.max(minSpawnInterval, baseSpawnInterval - this.elapsed * spawnRampPerSecond);
    }

    for (const item of this.items) {
      item.update(dt);

      if (this.isCaught(item)) {
        item.active = false;
        this.score += 10 * this.chain;
        this.chain += 1;
        this.bestChain = Math.max(this.bestChain, this.chain);
        this.player.color = item.color;
        this.spawnBurst(item.x, item.y, item.color);
        this.syncUI();
      } else if (item.y - item.radius > this.config.height) {
        item.active = false;
        this.chain = 1;
        this.lives -= 1;
        this.syncUI();
        if (this.lives <= 0) {
          this.endGame();
        }
      }
    }

    this.items = this.items.filter((item) => item.active);

    for (const p of this.particles) {
      p.update(dt);
    }
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  endGame() {
    this.mode = 'gameover';
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      localStorage.setItem(this.config.storageKey, String(this.bestScore));
    }
    this.syncUI();
    this.ui.showGameOver(true, this.score, this.bestChain);
  }

  syncUI() {
    this.ui.updateHud({
      score: this.score,
      chain: this.chain,
      lives: this.lives,
      best: this.bestScore,
    });
  }

  loop(timestamp) {
    const rawDt = (timestamp - this.lastTime) / 1000;
    const dt = Math.min(rawDt, this.config.maxDeltaTime);
    this.lastTime = timestamp;

    this.update(dt);
    this.renderer.render({
      player: this.player,
      items: this.items,
      particles: this.particles,
    });

    this.rafId = requestAnimationFrame(this.loop);
  }
}
