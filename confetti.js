// confetti.js - A versatile, reusable confetti generator
// Author: Addin
// Future-proof, customizable confetti effect

class Confetti {
  constructor(options = {}) {
    // Default settings
    this.settings = Object.assign({
      colors: ["#ff0a54", "#ff477e", "#ff7096", "#ff85a1", "#fbb1bd", "#f9bec7"],
      shapes: ["circle", "square", "triangle", "line"],
      particleCount: 150,
      gravity: 0.5,
      terminalVelocity: 5,
      drag: 0.075,
      duration: 3000, // ms
      parent: document.body
    }, options);

    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.resizeCanvas();

    this.settings.parent.appendChild(this.canvas);
    window.addEventListener("resize", () => this.resizeCanvas());

    this.particles = [];
    this.animationFrame = null;
  }

  // Resize canvas to fill parent
  resizeCanvas() {
    this.canvas.width = this.settings.parent.clientWidth;
    this.canvas.height = this.settings.parent.clientHeight;
  }

  // Generate random number between min & max
  randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Create a single particle
  createParticle() {
    const color = this.settings.colors[
      Math.floor(Math.random() * this.settings.colors.length)
    ];
    const shape = this.settings.shapes[
      Math.floor(Math.random() * this.settings.shapes.length)
    ];

    return {
      x: this.randomRange(0, this.canvas.width),
      y: this.randomRange(-20, this.canvas.height / 2),
      size: this.randomRange(5, 15),
      weight: this.randomRange(2, 5),
      color,
      shape,
      angle: this.randomRange(0, 2 * Math.PI),
      rotationSpeed: this.randomRange(-0.1, 0.1),
      velocity: {
        x: this.randomRange(-2, 2),
        y: this.randomRange(-10, -5),
      },
    };
  }

  // Draw a particle
  drawParticle(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.angle);
    this.ctx.fillStyle = p.color;

    switch (p.shape) {
      case "circle":
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, 2 * Math.PI);
        this.ctx.fill();
        break;
      case "square":
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        break;
      case "triangle":
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size);
        this.ctx.lineTo(p.size, p.size);
        this.ctx.lineTo(-p.size, p.size);
        this.ctx.closePath();
        this.ctx.fill();
        break;
      case "line":
        this.ctx.fillRect(-p.size / 2, 0, p.size, 2);
        break;
    }

    this.ctx.restore();
  }

  // Update particle position
  updateParticle(p) {
    p.velocity.y += this.settings.gravity;
    p.velocity.y *= 1 - this.settings.drag;
    p.velocity.y = Math.min(p.velocity.y, this.settings.terminalVelocity);

    p.x += p.velocity.x;
    p.y += p.velocity.y;
    p.angle += p.rotationSpeed;
  }

  // Start animation
  start() {
    this.particles = Array.from({ length: this.settings.particleCount }, () =>
      this.createParticle()
    );

    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > this.settings.duration) {
        this.stop();
        return;
      }

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.particles.forEach((p) => {
        this.updateParticle(p);
        this.drawParticle(p);
      });

      this.animationFrame = requestAnimationFrame(animate);
    };

    animate();
  }

  // Stop animation and cleanup
  stop() {
    cancelAnimationFrame(this.animationFrame);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.settings.parent.removeChild(this.canvas);
  }
}

// Easy global helper
function launchConfetti(options) {
  const confetti = new Confetti(options);
  confetti.start();
  return confetti;
}

export { Confetti, launchConfetti };
