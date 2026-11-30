/**
 * Zero-dependency HTML5 Canvas celebration engine for confetti bursts and fireworks.
 * Respects prefers-reduced-motion cleanly.
 */

const PALETTE = [
  '#f472b6', // Pastel Pink
  '#c084fc', // Lavender / Soft Purple
  '#fdba74', // Peach
  '#facc15', // Champagne Gold
  '#fbcfe8', // Rose Mist
  '#ffffff', // White Sparkle
];

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function launchConfettiBurst({
  originX = 0.5,
  originY = 0.5,
  count = 85,
  spread = 360,
} = {}) {
  if (prefersReducedMotion() || typeof document === 'undefined') return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const startX = width * originX;
  const startY = height * originY;
  const particles = Array.from({ length: count }, (_, idx) => {
    const angleDeg = (Math.random() - 0.5) * spread - 90;
    const angle = (angleDeg * Math.PI) / 180;
    const speed = 4 + Math.random() * 10;
    return {
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 2,
      size: 5 + Math.random() * 6,
      color: PALETTE[idx % PALETTE.length],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      alpha: 1,
      shape: idx % 3 === 0 ? 'circle' : idx % 3 === 1 ? 'rect' : 'star',
    };
  });

  let frameId = null;
  let frame = 0;

  function drawStar(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const b = a + Math.PI / 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(b) * (r * 0.45), Math.sin(b) * (r * 0.45));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, width, height);

    let alive = 0;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy += 0.22;
      p.rotation += p.vr;
      if (frame > 55) {
        p.alpha -= 0.018;
      }

      if (p.alpha <= 0.02 || p.y > height + 40) continue;
      alive += 1;

      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        drawStar(p.x, p.y, p.size * 0.65, p.rotation);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        ctx.restore();
      }
    }

    ctx.globalAlpha = 1;
    if (alive > 0 && frame < 180) {
      frameId = window.requestAnimationFrame(tick);
    } else {
      if (frameId) window.cancelAnimationFrame(frameId);
      canvas.remove();
    }
  }

  frameId = window.requestAnimationFrame(tick);
}

export function launchFireworksShow(bursts = 5) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < bursts; i += 1) {
    window.setTimeout(() => {
      launchConfettiBurst({
        originX: 0.2 + Math.random() * 0.6,
        originY: 0.22 + Math.random() * 0.35,
        count: 68,
        spread: 360,
      });
    }, i * 280);
  }
}
