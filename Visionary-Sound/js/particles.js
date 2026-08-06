/* ============================================================
   VISIONARY SOUND — particles.js
   Lightweight canvas particle network for the hero background.
   No libraries — pure Canvas 2D. Pauses when the hero is
   off-screen or the tab is hidden, and disables itself when
   the user prefers reduced motion.
   ============================================================ */

(() => {
  'use strict';

  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;     // Respect user preference

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;
  let running = true;
  let rafId = null;

  /* Particle density scales with viewport size, capped for performance */
  const particleCount = () =>
    Math.min(Math.floor((width * height) / 16000), 90);

  const LINK_DIST = 130;                // Max distance to draw a link line

  /* ---------- Setup ---------- */
  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
  };

  const initParticles = () => {
    particles = Array.from({ length: particleCount() }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6
    }));
  };

  /* ---------- Render loop ---------- */
  const draw = () => {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    // Move + draw particles
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around the edges for endless drift
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(27, 43, 92, 0.35)';   // Soft navy dots on white
      ctx.fill();
    }

    // Link nearby particles with faint lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.14;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(249, 115, 22, ${alpha})`; // Warm orange links
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  /* ---------- Performance guards ---------- */
  // Pause when the hero scrolls out of view
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      running = entry.isIntersecting && !document.hidden;
      if (running && rafId === null) {
        rafId = requestAnimationFrame(draw);
      } else if (!running && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0 }
  );
  heroObserver.observe(canvas.parentElement);

  // Pause when the tab is hidden
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running && rafId === null) rafId = requestAnimationFrame(draw);
  });

  /* ---------- Init ---------- */
  window.addEventListener('resize', resize, { passive: true });
  resize();
  rafId = requestAnimationFrame(draw);
})();
