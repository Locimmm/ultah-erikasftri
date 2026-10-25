/**
 * Lightweight Floating Sakura Petals & Sparkles Particle Engine
 * 60FPS Canvas Animation, battery-efficient, mobile-optimized
 */

class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.maxPetals = 22;   // Optimized count for smooth mobile performance
    this.maxSparkles = 18;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.animId = null;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });

    // Seed petals
    for (let i = 0; i < this.maxPetals; i++) {
      this.particles.push(this.createPetal(true));
    }

    // Seed sparkles
    for (let i = 0; i < this.maxSparkles; i++) {
      this.particles.push(this.createSparkle(true));
    }

    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);
  }

  createPetal(randomY = false) {
    return {
      type: 'petal',
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -20,
      size: 9 + Math.random() * 8,
      speedY: 0.8 + Math.random() * 1.2,
      speedX: (Math.random() - 0.5) * 0.8,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 1.5,
      flipSpeed: 0.02 + Math.random() * 0.03,
      flip: 0,
      color: Math.random() > 0.4 ? '#ffb3cb' : '#ff94b8',
      opacity: 0.55 + Math.random() * 0.35
    };
  }

  createSparkle(randomY = false) {
    return {
      type: 'sparkle',
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : Math.random() * this.height,
      radius: 1.5 + Math.random() * 2.2,
      alpha: Math.random(),
      alphaSpeed: 0.015 + Math.random() * 0.02,
      color: Math.random() > 0.5 ? '#ffffff' : '#ffd1dc'
    };
  }

  drawPetal(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate((p.rotation * Math.PI) / 180);
    this.ctx.scale(Math.cos(p.flip), 1);
    this.ctx.globalAlpha = p.opacity;

    this.ctx.beginPath();
    this.ctx.moveTo(0, 0);
    this.ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size / 2, p.size / 2, 0, p.size);
    this.ctx.bezierCurveTo(p.size / 2, p.size / 2, p.size / 2, -p.size / 2, 0, 0);
    this.ctx.fillStyle = p.color;
    this.ctx.fill();

    this.ctx.restore();
  }

  drawSparkle(s) {
    this.ctx.save();
    this.ctx.globalAlpha = Math.abs(Math.sin(s.alpha));
    this.ctx.fillStyle = s.color;
    this.ctx.beginPath();
    this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      if (p.type === 'petal') {
        p.y += p.speedY;
        p.x += Math.sin(p.y * 0.01) + p.speedX;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        if (p.y > this.height + 25 || p.x < -30 || p.x > this.width + 30) {
          this.particles[i] = this.createPetal(false);
        } else {
          this.drawPetal(p);
        }
      } else if (p.type === 'sparkle') {
        const s = p;
        s.alpha += s.alphaSpeed;
        this.drawSparkle(s);
      }
    }

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

// Confetti burst for victory
window.launchConfetti = function() {
  const colors = ['#ff5e97', '#ff85a1', '#ffc837', '#ffffff', '#ffb8d2'];
  const count = 75;
  const container = document.body;

  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    const size = 6 + Math.random() * 8;
    const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 80;
    const startY = window.innerHeight * 0.45;
    const endX = startX + (Math.random() - 0.5) * window.innerWidth * 0.9;
    const endY = startY + (Math.random() - 0.3) * window.innerHeight * 0.7;
    const rotation = Math.random() * 720;
    const color = colors[Math.floor(Math.random() * colors.length)];

    confetti.style.position = 'fixed';
    confetti.style.left = `${startX}px`;
    confetti.style.top = `${startY}px`;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size * 0.7}px`;
    confetti.style.backgroundColor = color;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.transition = 'all 1.4s cubic-bezier(0.25, 1, 0.5, 1)';

    container.appendChild(confetti);

    requestAnimationFrame(() => {
      confetti.style.transform = `translate(${endX - startX}px, ${endY - startY}px) rotate(${rotation}deg)`;
      confetti.style.opacity = '0';
    });

    setTimeout(() => {
      confetti.remove();
    }, 1500);
  }
};

window.ParticleEngine = ParticleEngine;
