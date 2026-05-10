'use strict';

/* ═══════════════════════════════════════════════════════
   BAMBAM HOMEZ — main.js
   Cursor · Navbar · Hero load · Stats counter
   Progress bars · Scroll reveal · Filter tabs
   Scroll-to-top · Contact form · Anchor scroll
   ═══════════════════════════════════════════════════════ */

function lerp(a, b, t) { return a + (b - a) * t; }

// ══════════════════════════════════════════════════════
// 1. CUSTOM CURSOR
// ══════════════════════════════════════════════════════
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  (function loop() {
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(loop);
  })();

  const interactive = 'a, button, input, textarea, select, [role="button"]';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) {
      dot.classList.add('hovered');
      ring.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) {
      dot.classList.remove('hovered');
      ring.classList.remove('hovered');
    }
  });
})();

// ══════════════════════════════════════════════════════
// 2. NAVBAR MORPH ON SCROLL
// ══════════════════════════════════════════════════════
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  function check() { navbar.classList.toggle('scrolled', window.scrollY > 60); }
  window.addEventListener('scroll', check, { passive: true });
  check();
})();

// ══════════════════════════════════════════════════════
// 3. MOBILE MENU
// ══════════════════════════════════════════════════════
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('mobileMenu');
  const closeBtn  = document.getElementById('mobileClose');
  if (!hamburger || !menu) return;

  function openMenu() {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeMenu));
})();

// ══════════════════════════════════════════════════════
// 4. HERO LOAD
// ══════════════════════════════════════════════════════
(function initHeroLoad() {
  const content = document.getElementById('heroContent');
  if (!content) return;
  requestAnimationFrame(() => requestAnimationFrame(() => content.classList.add('loaded')));
})();

// ══════════════════════════════════════════════════════
// 5. SCROLL REVEAL
// ══════════════════════════════════════════════════════
(function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.delay || 0, 10);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-block').forEach(el => observer.observe(el));
})();

// ══════════════════════════════════════════════════════
// 6. STATS COUNTER
// ══════════════════════════════════════════════════════
(function initStatsCounter() {
  const statEls = document.querySelectorAll('.stat-number');
  if (!statEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el       = entry.target;
      const target   = parseInt(el.dataset.target, 10);
      const prefix   = el.dataset.prefix || '';
      const suffix   = el.dataset.suffix || '';
      const duration = 1800;
      const start    = performance.now();

      function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.round(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + target + suffix;
      }

      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
})();

// ══════════════════════════════════════════════════════
// 7. PROGRESS BARS
// ══════════════════════════════════════════════════════
(function initProgressBars() {
  const bars = document.querySelectorAll('.progress-fill, .portal-progress-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el          = entry.target;
      const targetWidth = (el.dataset.width || 0) + '%';
      setTimeout(() => { el.style.width = targetWidth; }, 150);
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

// ══════════════════════════════════════════════════════
// 8. FILTER TABS
// ══════════════════════════════════════════════════════
(function initFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('.portal-filters')
         .querySelectorAll('.filter-tab')
         .forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();

// ══════════════════════════════════════════════════════
// 9. SCROLL TO TOP
// ══════════════════════════════════════════════════════
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ══════════════════════════════════════════════════════
// 10. CONTACT FORM
// ══════════════════════════════════════════════════════
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn      = form.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent    = 'Enquiry Sent ✓';
    btn.style.background = 'rgba(255,153,0,0.2)';
    btn.style.color      = '#FF9900';
    setTimeout(() => {
      btn.textContent    = original;
      btn.style.background = '';
      btn.style.color      = '';
      form.reset();
    }, 3500);
  });
})();

// ══════════════════════════════════════════════════════
// 11. SMOOTH ANCHOR SCROLL
// ══════════════════════════════════════════════════════
(function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
