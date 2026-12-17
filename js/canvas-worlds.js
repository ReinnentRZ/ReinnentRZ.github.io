const CELL = 6;

function setupCanvas(id, drawFrame, reducedMotion) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let visible = true;
  let rafId = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.floor(rect.width / CELL));
    h = Math.max(1, Math.floor(rect.height / CELL));
    canvas.width = w;
    canvas.height = h;
    ctx.imageSmoothingEnabled = false;
    drawFrame(ctx, w, h, performance.now());
  }

  function startLoop() {
    if (reducedMotion || rafId !== null) return;
    const loop = (t) => {
      if (!visible) {
        rafId = null;
        return;
      }
      if (w > 0 && h > 0) drawFrame(ctx, w, h, t);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener('resize', resize);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) startLoop();
    }, { rootMargin: '100px' }).observe(canvas);
  }

  resize();
  startLoop();
}

function drawCloud(ctx, x, y, color) {
  ctx.fillStyle = color;
  const cx = Math.floor(x);
  const cy = Math.floor(y);
  ctx.fillRect(cx + 2, cy, 6, 2);
  ctx.fillRect(cx, cy + 2, 10, 3);
}

function drawHill(ctx, cx, baseY, r, color, highlight) {
  for (let dy = 0; dy < r; dy++) {
    const span = Math.floor(Math.sqrt(r * r - dy * dy) * 1.25);
    ctx.fillStyle = color;
    ctx.fillRect(cx - span, baseY - r + dy, span * 2, 1);
    if (dy < r * 0.4) {
      ctx.fillStyle = highlight;
      ctx.fillRect(cx - span + 2, baseY - r + dy, Math.max(2, span), 1);
    }
  }
}

function drawPipe(ctx, x, groundY, height) {
  ctx.fillStyle = '#2B7A30';
  ctx.fillRect(x, groundY - height, 8, height);
  ctx.fillStyle = '#43B047';
  ctx.fillRect(x + 1, groundY - height, 3, height);
  ctx.fillStyle = '#1D5921';
  ctx.fillRect(x - 1, groundY - height, 10, 3);
  ctx.fillStyle = '#63D467';
  ctx.fillRect(x, groundY - height, 4, 2);
}

function drawBird(ctx, x, y, flap) {
  ctx.fillStyle = '#3B1F2B';
  ctx.fillRect(x, y + (flap ? 0 : 1), 1, 1);
  ctx.fillRect(x + 1, y + 1, 1, 1);
  ctx.fillRect(x + 2, y + (flap ? 0 : 1), 1, 1);
}

function drawCrystal(ctx, x, groundY, hCrystal, color, pulse) {
  ctx.fillStyle = color;
  ctx.fillRect(x, groundY - hCrystal, 2, hCrystal);
  ctx.fillRect(x - 1, groundY - Math.floor(hCrystal * 0.6), 4, Math.floor(hCrystal * 0.6));
  ctx.fillStyle = pulse ? '#FFFFFF' : '#DDEEFF';
  ctx.fillRect(x, groundY - hCrystal + 1, 1, 2);
}

export function initWorlds(reducedMotion) {
  let mouseNX = 0.5;
  let mouseNY = 0.5;

  window.addEventListener('mousemove', (e) => {
    mouseNX = e.clientX / Math.max(1, window.innerWidth);
    mouseNY = e.clientY / Math.max(1, window.innerHeight);
    if (!reducedMotion && Math.random() < 0.35) {
      const sp = document.createElement('span');
      sp.setAttribute('aria-hidden', 'true');
      sp.style.cssText = `position:fixed;left:${e.clientX + (Math.random() * 10 - 5)}px;top:${e.clientY + (Math.random() * 10 - 5)}px;width:5px;height:5px;background:${Math.random() > 0.5 ? '#FBD000' : '#70D6FF'};pointer-events:none;z-index:60;transition:transform 450ms steps(4,end),opacity 450ms steps(4,end);`;
      document.body.appendChild(sp);
      requestAnimationFrame(() => {
        sp.style.transform = 'translateY(-10px)';
        sp.style.opacity = '0';
      });
      setTimeout(() => sp.remove(), 460);
    }
  }, { passive: true });

  const sunsetLeaves = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 37) % 200,
    y: (i * 23) % 90,
    speed: 0.012 + (i % 3) * 0.005,
    color: i % 2 === 0 ? '#FFE5B4' : '#FBD000'
  }));

  setupCanvas('canvas-sunset', (ctx, w, h, t) => {
    const bands = ['#8A4F7D', '#D46A5E', '#F49D6E', '#F9C784', '#FFE5B4'];
    const bh = Math.ceil(h / bands.length);
    bands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i * bh, w, bh + 1);
    });

    const px = reducedMotion ? 0 : Math.round((mouseNX - 0.5) * 4);
    const py = reducedMotion ? 0 : Math.round((mouseNY - 0.5) * 2);

    const sx = Math.floor(w * 0.78) + Math.round(px * 0.5);
    const sy = Math.floor(h * 0.56) + Math.round(py * 0.5);
    ctx.fillStyle = '#FFEBC2';
    ctx.fillRect(sx - 7, sy - 7, 14, 14);
    ctx.fillStyle = '#FBD000';
    ctx.fillRect(sx - 5, sy - 5, 10, 10);

    const birdBaseX = reducedMotion ? Math.floor(w * 0.62) : Math.floor(((t * 0.006) % (w + 40)) - 20);
    const flap = !reducedMotion && Math.floor(t / 240) % 2 === 0;
    drawBird(ctx, birdBaseX, Math.floor(h * 0.24), flap);
    drawBird(ctx, birdBaseX - 6, Math.floor(h * 0.28), !flap);
    drawBird(ctx, birdBaseX - 11, Math.floor(h * 0.22), flap);

    const shift1 = reducedMotion ? 0 : (t * 0.0038) % (w + 20);
    const shift2 = reducedMotion ? 0 : (t * 0.0022) % (w + 20);
    drawCloud(ctx, ((shift1 - 15) % (w + 20)) + px, Math.floor(h * 0.16), '#FFE5D9');
    drawCloud(ctx, (((shift2 + w * 0.45) % (w + 20)) - 10) + Math.round(px * 0.6), Math.floor(h * 0.28), '#FFD6BA');

    const groundY = Math.max(4, h - 4);
    const hillShift = Math.round(px * 1.2);
    drawHill(ctx, Math.floor(w * 0.14) + hillShift, groundY, 15, '#2E6F40', '#43B047');
    drawHill(ctx, Math.floor(w * 0.52) + hillShift, groundY, 11, '#265C36', '#3A9440');
    drawPipe(ctx, Math.floor(w * 0.88) + hillShift, groundY, 11);

    ctx.fillStyle = '#2B7A30';
    ctx.fillRect(0, groundY, w, 4);

    const sway = reducedMotion ? 0 : (Math.floor(t / 450) % 2 === 0 ? 1 : 0);
    ctx.fillStyle = '#7CE078';
    for (let gx = 4; gx < w; gx += 11) {
      ctx.fillRect(gx, groundY - 1, 1, 1);
      ctx.fillRect(gx + sway, groundY - 2, 1, 1);
    }

    sunsetLeaves.forEach((lf, idx) => {
      const lx = Math.floor((lf.x + (reducedMotion ? 0 : Math.sin(t * 0.001 + idx) * 6)) % w);
      const ly = Math.floor((lf.y + (reducedMotion ? 0 : t * lf.speed)) % Math.max(10, groundY - 2));
      ctx.fillStyle = lf.color;
      ctx.fillRect(lx, ly, 2, 1);
    });
  }, reducedMotion);

  const surfaceSparkles = Array.from({ length: 20 }, (_, i) => ({
    x: (i * 41) % 220,
    y: (i * 19) % 80,
    phase: i * 0.8
  }));

  setupCanvas('canvas-surface', (ctx, w, h, t) => {
    ctx.clearRect(0, 0, w, h);
    surfaceSparkles.forEach((s, i) => {
      const on = reducedMotion || Math.sin(t * 0.003 + s.phase) > 0.15;
      if (!on) return;
      const x = s.x % w;
      const y = (s.y - (reducedMotion ? 0 : Math.floor((t * 0.004) % 12)) + h) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(251, 208, 0, 0.75)' : 'rgba(255, 240, 198, 0.65)';
      ctx.fillRect(x, y, 1, 1);
    });
  }, reducedMotion);

  const powerParticles = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 27 + 9) % 200,
    speed: 0.015 + (i % 4) * 0.004,
    phase: i * 0.7
  }));

  setupCanvas('canvas-powerups', (ctx, w, h, t) => {
    ctx.fillStyle = '#1D223D';
    ctx.fillRect(0, 0, w, h);

    drawPipe(ctx, 4, h, 8);
    drawPipe(ctx, w - 14, h, 8);

    powerParticles.forEach((p, i) => {
      const px = (p.x + (reducedMotion ? 0 : Math.floor(Math.sin(t * 0.002 + p.phase) * 2))) % w;
      const py = h - Math.floor(((reducedMotion ? i * 7 : t * p.speed + i * 9) % Math.max(12, h)));
      ctx.fillStyle = i % 3 === 0 ? '#FBD000' : i % 3 === 1 ? '#E52521' : '#70D6FF';
      ctx.fillRect(px, py, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
    });
  }, reducedMotion);

  const cavernSpores = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 29) % 200,
    y: (i * 17) % 70,
    phase: i * 1.1
  }));
  const cavernDroplets = Array.from({ length: 5 }, (_, i) => ({
    x: (i * 43 + 18) % 200,
    offset: i * 1.9
  }));

  setupCanvas('canvas-cavern', (ctx, w, h, t) => {
    const bands = ['#181C32', '#202240', '#29274C', '#322A54'];
    const bh = Math.ceil(h / bands.length);
    bands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i * bh, w, bh + 1);
    });

    const px = reducedMotion ? 0 : Math.round((mouseNX - 0.5) * 3);
    const groundY = Math.max(1, h - 3);
    const pulseA = !reducedMotion && Math.floor(t / 600) % 2 === 0;
    const pulseB = !reducedMotion && Math.floor(t / 600) % 2 === 1;

    drawCrystal(ctx, Math.floor(w * 0.08) + px, groundY, 8, '#5C94FC', pulseA);
    drawCrystal(ctx, Math.floor(w * 0.14) + px, groundY, 5, '#43B047', pulseB);
    drawPipe(ctx, Math.floor(w * 0.88) + px, groundY, 12);
    drawCrystal(ctx, Math.floor(w * 0.81) + px, groundY, 7, '#FBD000', pulseA);

    ctx.fillStyle = '#121526';
    ctx.fillRect(0, groundY, w, 3);

    cavernDroplets.forEach((d) => {
      const dx = d.x % w;
      const prog = reducedMotion ? 0.3 : ((t * 0.0007 + d.offset) % 1);
      const dy = Math.floor(prog * groundY);
      ctx.fillStyle = '#70D6FF';
      ctx.fillRect(dx, dy, 1, 2);
    });

    cavernSpores.forEach((f, i) => {
      const fx = Math.floor((f.x + (reducedMotion ? 0 : Math.sin(t * 0.0012 + f.phase) * 5) + w) % w);
      const fy = Math.floor((f.y + (reducedMotion ? 0 : Math.cos(t * 0.001 + f.phase) * 3) + groundY) % groundY);
      ctx.fillStyle = i % 2 === 0 ? '#7CE078' : '#70D6FF';
      ctx.fillRect(fx, fy, 1, 1);
    });
  }, reducedMotion);

  const nightSparks = Array.from({ length: 10 }, (_, i) => ({
    offset: i * 1.3,
    dx: (i % 5) - 2
  }));

  setupCanvas('canvas-night', (ctx, w, h, t) => {
    ctx.fillStyle = '#111524';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 28; i++) {
      const sx = (i * 37 + 5) % w;
      const sy = (i * 19 + 2) % Math.max(8, Math.floor(h * 0.72));
      const blink = reducedMotion || ((Math.floor(t / 500) + i) % 3 !== 0);
      if (blink) {
        ctx.fillStyle = i % 4 === 0 ? '#FBD000' : '#FFFFFF';
        ctx.fillRect(sx, sy, 1, 1);
      }
    }

    if (!reducedMotion) {
      const cycle = (t * 0.00035) % 4;
      if (cycle < 1) {
        const stx = Math.floor(w * 0.2 + cycle * w * 0.55);
        const sty = Math.floor(h * 0.12 + cycle * h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(stx, sty, 2, 1);
        ctx.fillStyle = '#FBD000';
        ctx.fillRect(stx - 3, sty - 1, 2, 1);
      }
    }

    const gy = Math.max(1, h - 3);
    ctx.fillStyle = '#1F2937';
    ctx.fillRect(0, gy, w, 3);

    const fx = Math.floor(w * 0.84);
    const flick = reducedMotion ? 0 : Math.floor(t / 180) % 2;
    ctx.fillStyle = flick ? 'rgba(251, 208, 0, 0.25)' : 'rgba(229, 37, 33, 0.22)';
    ctx.fillRect(fx - 10, gy, 21, 2);

    ctx.fillStyle = '#7A4A2C';
    ctx.fillRect(fx - 3, gy - 2, 7, 2);
    ctx.fillStyle = '#E52521';
    ctx.fillRect(fx - 2, gy - 5 - flick, 5, 3 + flick);
    ctx.fillStyle = '#FBD000';
    ctx.fillRect(fx - 1, gy - 4, 3, 2);
    ctx.fillStyle = '#FFF0C6';
    ctx.fillRect(fx, gy - 3, 1, 1);

    nightSparks.forEach((sp, i) => {
      const progress = reducedMotion ? (i * 0.1) : ((t * 0.002 + sp.offset) % 1);
      const sy = Math.floor(gy - 6 - progress * 14);
      const sx = fx + sp.dx + (reducedMotion ? 0 : Math.floor(Math.sin(t * 0.005 + i)));
      ctx.fillStyle = progress < 0.5 ? '#FBD000' : '#E52521';
      ctx.fillRect(sx, sy, 1, 1);
    });
  }, reducedMotion);

  const labParticles = Array.from({ length: 16 }, (_, i) => ({
    x: (i * 31 + 5) % 210,
    y: (i * 19 + 3) % 90,
    phase: i * 0.9
  }));

  setupCanvas('canvas-github-lab', (ctx, w, h, t) => {
    ctx.fillStyle = '#14192E';
    ctx.fillRect(0, 0, w, h);

    labParticles.forEach((p, i) => {
      const on = reducedMotion || Math.sin(t * 0.0025 + p.phase) > 0;
      if (!on) return;
      const px = p.x % w;
      const py = p.y % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(67, 176, 71, 0.55)' : i % 3 === 1 ? 'rgba(251, 208, 0, 0.45)' : 'rgba(112, 214, 255, 0.4)';
      ctx.fillRect(px, py, 1, 1);
    });
  }, reducedMotion);
}
