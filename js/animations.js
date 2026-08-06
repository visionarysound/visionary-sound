/* ============================================================
   VISIONARY SOUND — animations.js
   Intersection Observer reveals · Hero typing effect ·
   Mouse glow · Scroll progress bar
   ============================================================ */

(() => {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Scroll-reveal (Intersection Observer) ----------
     Every element with .reveal fades/slides in when it enters
     the viewport. Siblings inside the same parent are staggered. */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    // Stagger siblings: each .reveal gets a delay based on its
    // position among .reveal siblings within the same parent.
    revealEls.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) =>
        c.classList.contains('reveal')
      );
      const index = siblings.indexOf(el);
      el.style.transitionDelay = `${Math.min(index * 90, 540)}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Reveal once, stay visible
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 2. Hero typing animation ---------- */
  const typingEl = document.getElementById('typingText');
  const phrases = [
    'AI Smart Glasses. Smart Cane. One system.',
    'Object detection in real time.',
    'Voice guidance in your language.',
    'Safe, independent navigation.'
  ];

  if (typingEl) {
    if (prefersReducedMotion) {
      typingEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const type = () => {
        const phrase = phrases[phraseIndex];

        typingEl.textContent = deleting
          ? phrase.slice(0, --charIndex)
          : phrase.slice(0, ++charIndex);

        let delay = deleting ? 32 : 62;

        if (!deleting && charIndex === phrase.length) {
          delay = 2100;                 // Pause at full phrase
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          delay = 450;                  // Pause before next phrase
        }

        setTimeout(type, delay);
      };

      setTimeout(type, 900);            // Start after the loader fades
    }
  }

  /* ---------- 3. Mouse glow ---------- */
  const glow = document.getElementById('mouseGlow');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (glow && finePointer && !prefersReducedMotion) {
    let targetX = -500, targetY = -500; // Off-screen until first move
    let x = targetX, y = targetY;

    window.addEventListener('pointermove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    // Smooth trailing motion via requestAnimationFrame lerp
    const animateGlow = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  } else if (glow) {
    glow.style.display = 'none';        // Hide on touch devices
  }

  /* ---------- 4. Scroll progress bar ---------- */
  const progress = document.getElementById('scrollProgress');

  const updateProgress = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${pct}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
})();
