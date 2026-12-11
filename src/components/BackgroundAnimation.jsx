import { useEffect, useRef } from 'react';

const DARK_PALETTE = {
  orbs: [
    { r: 79, g: 109, b: 122, alpha: 0.24 },   // 30% Slate Teal (#4F6D7A)
    { r: 221, g: 110, b: 66, alpha: 0.13 },   // 10% Terracotta (#DD6E42)
    { r: 232, g: 218, b: 178, alpha: 0.08 },  // Sand Cream (#E8DAB2)
  ],
  dotColor: '232, 218, 178',
  lineColor: '79, 109, 122',
  dotAlphaMin: 0.22,
  dotAlphaMax: 0.65,
  lineAlpha: 0.2,
  cursorLineAlpha: 0.34,
};

const LIGHT_PALETTE = {
  orbs: [
    { r: 79, g: 109, b: 122, alpha: 0.16 },   // 30% Slate Teal (#4F6D7A)
    { r: 221, g: 110, b: 66, alpha: 0.12 },   // 10% Terracotta (#DD6E42)
    { r: 232, g: 218, b: 178, alpha: 0.24 },  // 60% Warm Sand (#E8DAB2)
  ],
  dotColor: '79, 109, 122',
  lineColor: '221, 110, 66',
  dotAlphaMin: 0.2,
  dotAlphaMax: 0.5,
  lineAlpha: 0.12,
  cursorLineAlpha: 0.24,
};

function createParticles(width, height) {
  const isCompact = width < 768;
  const count = isCompact ? 16 : 36;
  const items = [];

  for (let i = 0; i < count; i += 1) {
    items.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isCompact ? 14 : 20),
      vy: (Math.random() - 0.5) * (isCompact ? 14 : 20),
      radius: 1.1 + Math.random() * 1.7,
      phase: Math.random() * Math.PI * 2,
    });
  }

  return items;
}

/**
 * Full-viewport fixed ambient background animation:
 * soft drifting aurora gradients + subtle interactive constellation particles.
 * Tuned for 60fps with capped DPR, visibility pause, and prefers-reduced-motion support.
 */
export default function BackgroundAnimation({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawStaticRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawStaticRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles = createParticles(width, height);

    const pointer = { x: -9999, y: -9999, active: false };

    const orbs = [
      { bx: 0.18, by: 0.22, size: 0.42, speedX: 0.22, speedY: 0.17, phase: 0.4 },
      { bx: 0.82, by: 0.34, size: 0.38, speedX: 0.18, speedY: 0.24, phase: 2.1 },
      { bx: 0.52, by: 0.78, size: 0.44, speedX: 0.15, speedY: 0.19, phase: 4.3 },
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (timeSec, dt) => {
      const palette = themeRef.current === 'light' ? LIGHT_PALETTE : DARK_PALETTE;
      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const maxDim = Math.max(width, height);

      // 1. Soft drifting aurora orbs
      for (let i = 0; i < orbs.length; i += 1) {
        const orb = orbs[i];
        const color = palette.orbs[i];
        const driftX = Math.sin(timeSec * orb.speedX + orb.phase) * width * 0.08;
        const driftY = Math.cos(timeSec * orb.speedY + orb.phase) * height * 0.07;

        const parallaxX = pointer.active ? (pointer.x - width * 0.5) * 0.025 : 0;
        const parallaxY = pointer.active ? (pointer.y - height * 0.5) * 0.025 : 0;

        const cx = width * orb.bx + driftX + parallaxX;
        const cy = height * orb.by + driftY + parallaxY;
        const rad = Math.max(180, maxDim * orb.size);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${color.alpha})`);
        grad.addColorStop(0.55, `rgba(${color.r}, ${color.g}, ${color.b}, ${color.alpha * 0.32})`);
        grad.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Update & draw subtle floating particles
      const linkDist = width < 768 ? 105 : 145;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (dt > 0) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.x < -20) p.x = width + 20;
          else if (p.x > width + 20) p.x = -20;

          if (p.y < -20) p.y = height + 20;
          else if (p.y > height + 20) p.y = -20;
        }

        const twinkle = (Math.sin(timeSec * 1.4 + p.phase) + 1) * 0.5;
        const alpha =
          palette.dotAlphaMin + twinkle * (palette.dotAlphaMax - palette.dotAlphaMin);

        ctx.fillStyle = `rgba(${palette.dotColor}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Soft constellation links between nearby particles
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * palette.lineAlpha;
            ctx.strokeStyle = `rgba(${palette.lineColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle interactive glow link near desktop cursor
        if (pointer.active && minDim >= 640) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const cursorRange = 165;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorRange * cursorRange) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / cursorRange) * palette.cursorLineAlpha;
            ctx.strokeStyle = `rgba(${palette.dotColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    };

    resize();

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        drawFrame(now / 1000, dt);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const startOrRenderStatic = () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0, 0);
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    redrawStaticRef.current = () => {
      if (reducedMotion) {
        drawFrame(0, 0);
      }
    };

    startOrRenderStatic();

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      startOrRenderStatic();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse') {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerout', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    mq.addEventListener('change', onMotionChange);

    return () => {
      redrawStaticRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}
