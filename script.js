/* ==========================================================================
   Beatrice Dacanay — site behaviour
   Theme toggle, mobile navigation, reveal animations, active nav links,
   and the email copy button.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const themeMeta = document.getElementById('theme-color');
  const themeColors = { light: '#FAF8F5', dark: '#0B1120' };

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncThemeUI() {
    const theme = currentTheme();
    const isDark = theme === 'dark';

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', themeColors[theme]);
    }
  }

  function applyTheme(next) {
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', next);
    syncThemeUI();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (error) {
        /* Storage may be unavailable in private contexts. */
      }
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== 'theme') return;
    const next = event.newValue === 'dark' ? 'dark' : 'light';
    if (root.getAttribute('data-theme') === next) return;
    applyTheme(next);
  });

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  let scrollTicking = false;

  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
  updateHeader();

  /* ---------- Mobile navigation ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  function setMenu(open) {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      setMenu(!primaryNav.classList.contains('is-open'));
    });

    primaryNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('click', (event) => {
      if (!primaryNav.classList.contains('is-open')) return;
      if (!header || !header.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  revealElements.forEach((element) => {
    const delay = element.getAttribute('data-delay');
    if (delay) element.style.setProperty('--reveal-delay', `${delay}ms`);
  });

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  /* ---------- Active navigation link ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Copy email ---------- */
  const copyButton = document.querySelector('.copy-btn');
  const copyStatus = document.getElementById('copy-status');
  const copyLabel = copyButton ? copyButton.querySelector('.copy-label') : null;
  let copyResetTimer;

  function legacyCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '0';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    if (!copied) throw new Error('Copy command failed');
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(text),
          new Promise((resolve, reject) => {
            window.setTimeout(() => reject(new Error('Clipboard timeout')), 1200);
          })
        ]);
        return;
      } catch (error) {
        /* Fall back to the legacy path below. */
      }
    }
    legacyCopy(text);
  }

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.getAttribute('data-copy') || '';
      try {
        await copyText(email);
        copyButton.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
      } catch (error) {
        if (copyStatus) copyStatus.textContent = 'Could not copy — please select the email address instead.';
      }

      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        copyButton.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copy email';
        if (copyStatus) copyStatus.textContent = '';
      }, 2400);
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
