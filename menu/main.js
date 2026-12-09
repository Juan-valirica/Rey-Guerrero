/* ═══════════════════════════════════════════════════════════════════
   REY GUERRERO · MENÚ DIGITAL — main.js
   Loader, scroll-progress, lazy backgrounds, reveals, nav activa,
   acento por sección, canvas del hero y lightbox de galería.
   Sin dependencias. Respeta prefers-reduced-motion.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1 · LOADER ─────────────────────────────────────────────────── */
  var loader = document.getElementById('loader');
  var loaderFill = document.getElementById('loaderFill');

  function hideLoader() {
    if (!loader || loader.classList.contains('hidden')) return;
    if (loaderFill) loaderFill.style.width = '100%';
    setTimeout(function () { loader.classList.add('hidden'); }, 350);
  }

  if (loaderFill) {
    // Progreso perceptual mientras llegan los recursos
    loaderFill.style.width = '60%';
  }
  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }
  // Red lenta o recurso colgado: la carta nunca debe quedar tapada
  setTimeout(hideLoader, 4000);

  /* ── 2 · SCROLL PROGRESS ────────────────────────────────────────── */
  var scrollBar = document.getElementById('scrollBar');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      if (scrollBar && max > 0) {
        scrollBar.style.width = (window.scrollY / max) * 100 + '%';
      }
      updateNavState();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── 3 · LAZY BACKGROUNDS (data-bg) ─────────────────────────────── */
  var bgTargets = document.querySelectorAll('[data-bg]');

  function loadBg(el) {
    var src = el.getAttribute('data-bg');
    if (!src) return;
    var img = new Image();
    img.onload = function () {
      el.style.backgroundImage = 'url("' + src + '")';
      el.classList.add('bg-loaded');
    };
    img.onerror = function () { el.classList.add('bg-loaded'); };
    img.src = src;
  }

  if ('IntersectionObserver' in window) {
    var bgObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          loadBg(entry.target);
          bgObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '300px 0px' });
    bgTargets.forEach(function (el) { bgObserver.observe(el); });
  } else {
    bgTargets.forEach(loadBg);
  }

  /* ── 4 · REVEALS ────────────────────────────────────────────────── */
  var revealSelector = [
    '.item', '.drink-item', '.viches-warning', '.viche-producer',
    '.viches-formats', '.postre-fullbleed-content', '.srv-card'
  ].join(',');
  var revealTargets = document.querySelectorAll(revealSelector);

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) { el.classList.add('revealed'); });
  } else {
    var staggerQueue = 0;
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Stagger corto entre items que entran juntos al viewport
        setTimeout(function () { el.classList.add('revealed'); }, (staggerQueue++ % 6) * 55);
        revealObserver.unobserve(el);
      });
      setTimeout(function () { staggerQueue = 0; }, 400);
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ── 5 · NAV ACTIVA + ACENTO POR SECCIÓN ────────────────────────── */
  var catNav = document.getElementById('catNav');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var catLinks = document.querySelectorAll('.cat-link');
  var dots = document.querySelectorAll('.dot');
  var currentSection = '';

  function updateNavState() {
    // cat-nav aparece al pasar el hero
    if (catNav) {
      var hero = document.getElementById('inicio');
      var past = hero ? window.scrollY > hero.offsetHeight * 0.75 : window.scrollY > 400;
      catNav.classList.toggle('visible', past);
    }
    // sección actual: la última cuyo tope quedó por encima del 40% del viewport
    var marker = window.scrollY + window.innerHeight * 0.4;
    var active = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= marker) active = sections[i];
    }
    if (!active || active.id === currentSection) return;
    currentSection = active.id;

    catLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-sec') === currentSection);
    });
    dots.forEach(function (d) {
      d.classList.toggle('active', d.getAttribute('href') === '#' + currentSection);
    });
    // El acento de la sección tiñe la UI compartida (progress bar, nav)
    var accent = active.getAttribute('data-accent');
    if (accent) document.documentElement.style.setProperty('--accent', accent);

    // Centra el link activo en el carril horizontal del cat-nav
    var activeLink = catNav && catNav.querySelector('.cat-link.active');
    if (activeLink && activeLink.scrollIntoView) {
      activeLink.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }
  updateNavState();

  /* ── 6 · HERO CANVAS — brasas que suben ─────────────────────────── */
  var canvas = document.getElementById('heroCanvas');
  if (canvas && !reducedMotion) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var running = true;

    function sizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);

    function spawn() {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.25 + Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.3,
        life: 0,
        maxLife: 260 + Math.random() * 240,
        hue: 18 + Math.random() * 26
      };
    }
    for (var p = 0; p < 42; p++) {
      var seed = spawn();
      seed.y = Math.random() * canvas.height;
      seed.life = Math.random() * seed.maxLife;
      particles.push(seed);
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < particles.length; i++) {
        var pt = particles[i];
        pt.y -= pt.vy;
        pt.x += pt.vx + Math.sin((pt.life + i * 7) / 46) * 0.22;
        pt.life++;
        if (pt.y < -12 || pt.life > pt.maxLife) { particles[i] = spawn(); continue; }
        var fade = Math.sin(Math.PI * (pt.life / pt.maxLife));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(' + pt.hue + ', 88%, 58%, ' + (0.28 * fade).toFixed(3) + ')';
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();

    // Pausa cuando el hero sale de pantalla o la pestaña queda oculta
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) tick();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting && !document.hidden;
        if (running) tick();
      }).observe(canvas);
    }
  }

  /* ── 7 · GALERÍA · LIGHTBOX ─────────────────────────────────────── */
  var lightbox = document.getElementById('galLightbox');
  var lbImg = document.getElementById('galLbImg');
  var lbClose = document.getElementById('galLbClose');
  var mosaic = document.getElementById('galeriaMosaic');
  var lastFocus = null;

  function openLightbox(img) {
    if (!lightbox || !lbImg) return;
    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (mosaic) {
    mosaic.addEventListener('click', function (e) {
      var img = e.target.closest && e.target.closest('.gal-item img');
      if (img) openLightbox(img);
    });
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) closeLightbox();
  });
})();
