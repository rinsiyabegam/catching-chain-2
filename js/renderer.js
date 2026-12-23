export class Renderer {
  constructor(ctx, config) {
    this.ctx = ctx;
    this.width = config.width;
    this.height = config.height;
  }

  clear() {
    const { ctx, width, height } = this;
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  drawPlayer(player) {
    const { ctx } = this;
    const radius = player.height / 2;

    ctx.save();
    ctx.shadowColor = player.color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = player.color;
    ctx.beginPath();
    ctx.roundRect(player.x, player.y, player.width, player.height, radius);
    ctx.fill();
    ctx.restore();
  }

  drawItems(items) {
    const { ctx } = this;
    for (const item of items) {
      ctx.save();
      ctx.shadowColor = item.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(item.x - item.radius * 0.3, item.y - item.radius * 0.3, item.radius * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawParticles(particles) {
    const { ctx } = this;
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  render(state) {
    this.clear();
    this.drawItems(state.items);
    this.drawPlayer(state.player);
    this.drawParticles(state.particles);
  }
}
