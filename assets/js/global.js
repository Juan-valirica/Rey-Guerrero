/* ═══════════════════════════════════════════════════════════════════
   REY GUERRERO · GLOBAL.JS
   Behaviour compartido por todas las páginas internas.
   Idempotente: si los elementos no existen, no hace nada.
   El landing (/) tiene su propio JS inline equivalente.
═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. HEADER: hide/show on scroll + scrolled state ─────────── */
  (function headerBehaviour() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastY   = 0;
    let ticking = false;
    const THRESHOLD = 80;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 50);

        if (y < THRESHOLD) {
          header.classList.remove('nav-hidden');
        } else if (y > lastY + 4) {
          header.classList.add('nav-hidden');
        } else if (y < lastY - 4) {
          header.classList.remove('nav-hidden');
        }
        lastY   = y;
        ticking = false;
      });
    }, { passive: true });
  })();


  /* ── 2. URL-aware active nav state ───────────────────────────── */
  (function activeNavByPath() {
    const path = window.location.pathname.replace(/\/index\.html$/, '/') || '/';
    const links = document.querySelectorAll('.nav-links a, .mobile-nav-link');
    links.forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || /^https?:/.test(raw)) return;
      // Resolve relative hrefs (../foo/) to an absolute pathname before comparing.
      const target = a.pathname.replace(/\/index\.html$/, '/');
      if (!target || target === '/') return;
      if (path === target || path.startsWith(target)) {
        a.classList.add('nav-active');
      }
    });
  })();


  /* ── 3. Smart home link: smooth-scroll-to-top if ya en / ─────── */
  (function smartHomeLink() {
    const path = window.location.pathname.replace(/\/index\.html$/, '/') || '/';
    document.querySelectorAll('[data-home-link]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (path === '/') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          const drawer = document.getElementById('mobile-nav');
          if (drawer && drawer.classList.contains('is-open')) {
            document.getElementById('mobile-nav-close')?.click();
          }
        }
      });
    });
  })();


  /* ── 3b. Año del copyright siempre al día ────────────────────── */
  (function copyrightYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('[data-copy-year]').forEach(el => {
      el.textContent = year;
    });
  })();


  /* ── 4. Mobile drawer: open / close / focus trap / swipe ─────── */
  (function mobileDrawer() {
    const toggle     = document.getElementById('nav-toggle');
    const nav        = document.getElementById('mobile-nav');
    const overlay    = document.getElementById('mobile-overlay');
    const closeInner = document.getElementById('mobile-nav-close');
    if (!toggle || !nav || !overlay) return;

    const getFocusables = () =>
      [...nav.querySelectorAll('a[href], button:not([disabled])')];

    const openMenu = () => {
      toggle.classList.add('is-open');
      nav.classList.add('is-open');
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      toggle.setAttribute('aria-expanded', 'true');
      nav.setAttribute('aria-hidden', 'false');
      nav.removeAttribute('inert');
      overlay.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        setTimeout(() => {
          const f = getFocusables();
          if (f.length) f[0].focus();
        }, 80);
      });
    };

    const closeMenu = () => {
      toggle.classList.remove('is-open');
      nav.classList.remove('is-open');
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      toggle.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-hidden', 'true');
      nav.setAttribute('inert', '');
      overlay.setAttribute('aria-hidden', 'true');
    };

    toggle.addEventListener('click', () =>
      toggle.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu()
    );
    overlay.addEventListener('click', closeMenu);
    if (closeInner) closeInner.addEventListener('click', () => { closeMenu(); toggle.focus(); });

    nav.querySelectorAll('.mobile-nav-link, .mobile-nav-ctas a').forEach(link =>
      link.addEventListener('click', closeMenu)
    );

    document.addEventListener('keydown', e => {
      if (!nav.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeMenu();
        toggle.focus();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusables();
        if (!focusables.length) return;
        const first = focusables[0];
        const last  = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    let swipeStartX = 0;
    nav.addEventListener('touchstart', e => {
      swipeStartX = e.touches[0].clientX;
    }, { passive: true });
    nav.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - swipeStartX;
      if (dx > 64) closeMenu();
    }, { passive: true });
  })();

})();
