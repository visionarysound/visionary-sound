/* ============================================================
   VISIONARY SOUND — main.js
   Loader · Navbar · Mobile menu · FAQ accordion · Forms ·
   Back-to-top · Active link highlighting
   ============================================================ */

(() => {
  'use strict';

  /* ---------- Page loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    // Small delay so the brand moment is visible even on fast loads
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
  // Safety net: never trap the user behind the loader
  setTimeout(() => loader.classList.add('hidden'), 4000);

  /* ---------- Sticky / glass navbar ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close the drawer when a link is chosen or Escape is pressed
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Active link highlighting ---------- */
  const sections = document.querySelectorAll('section[id]');
  const linkMap = new Map(
    [...document.querySelectorAll('.navbar__link')]
      .filter((a) => a.getAttribute('href')?.startsWith('#'))
      .map((a) => [a.getAttribute('href').slice(1), a])
  );

  const sectionSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = linkMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          linkMap.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => sectionSpy.observe(s));

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__item').forEach((item) => {
    const btn = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all items (single-open accordion)
      document.querySelectorAll('.faq__item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq__answer').style.maxHeight = null;
      });

      // Open the clicked one (unless it was already open)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Contact form (front-end demo) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      formStatus.textContent = 'Please fill in every field with a valid email.';
      return;
    }

    // No backend wired up yet — simulate success and reset
    formStatus.textContent = 'Message sent — we will reply within 2 business days.';
    contactForm.reset();
    setTimeout(() => (formStatus.textContent = ''), 6000);
  });

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterStatus = document.getElementById('newsletterStatus');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail');

    if (!email.checkValidity()) {
      newsletterStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    newsletterStatus.textContent = 'Subscribed. Welcome aboard!';
    newsletterForm.reset();
    setTimeout(() => (newsletterStatus.textContent = ''), 6000);
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
