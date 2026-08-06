/* ============================================================
   VISIONARY SOUND — counter.js
   Animated number counters for the Statistics section.
   Counters run once, when they first scroll into view.
   ============================================================ */

(() => {
  'use strict';

  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Ease-out curve so counters decelerate as they finish */
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;

    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }

    const duration = 1800; // ms
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(easeOutQuart(progress) * target);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target; // Snap to the exact final value
      }
    };

    requestAnimationFrame(tick);
  };

  /* Fire each counter once when visible */
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => counterObserver.observe(c));
})();
