document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('open');
    });
  }

  // Email form validation
  const form = document.getElementById('signup');
  if (form) {
    const email = form.querySelector('input[type="email"]');
    const error = form.querySelector('.error');
    form.addEventListener('submit', (e) => {
      if (!email.value || !email.validity.valid) {
        e.preventDefault();
        email.setAttribute('aria-invalid', 'true');
        if (error) error.textContent = 'Please enter a valid email.';
      }
    });
  }

  // Smooth scroll for hash links respecting reduced motion
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  // Focus element when hash changes
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) target.focus();
  }
  window.addEventListener('hashchange', () => {
    const target = document.querySelector(location.hash);
    if (target) target.focus();
  });

  // Current year in footer
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
