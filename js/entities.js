export class Player {
  constructor(config) {
    this.width = config.player.width;
    this.height = config.player.height;
    this.y = config.player.y;
    this.speed = config.player.speed;
    this.color = config.player.color;
    this.x = (config.width - this.width) / 2;
    this.boundsWidth = config.width;
  }

  reset() {
    this.x = (this.boundsWidth - this.width) / 2;
  }

  update(dt, input) {
    const direction = input.getDirection();
    if (direction !== 0) {
      this.x += direction * this.speed * dt;
    } else if (input.pointerX !== null) {
      const targetX = input.pointerX - this.width / 2;
      this.x += (targetX - this.x) * Math.min(1, dt * 18);
    }

    if (this.x < 0) this.x = 0;
    if (this.x + this.width > this.boundsWidth) {
      this.x = this.boundsWidth - this.width;
    }
  }
}

export class FallingItem {
  constructor(x, y, radius, speed, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.speed = speed;
    this.color = color;
    this.active = true;
  }

  update(dt) {
    this.y += this.speed * dt;
  }
}

export class Particle {
  constructor(x, y, color) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 60 + Math.random() * 140;
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 40;
    this.life = 0.35 + Math.random() * 0.25;
    this.maxLife = this.life;
    this.size = 2 + Math.random() * 3;
    this.color = color;
  }

  update(dt) {
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += 260 * dt;
  }

  get alpha() {
    return Math.max(0, this.life / this.maxLife);
  }
}
