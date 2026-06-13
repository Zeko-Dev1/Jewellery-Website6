/* ═══════════════════════════════════════════════════════════════════
   LUMIÈRE — Luxury Jewelry · script.js
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Preloader ──────────────────────────────────────────────────── */
  window.addEventListener('load', function () {
    setTimeout(function () {
      var loader = document.getElementById('preloader');
      if (loader) loader.classList.add('hidden');
    }, 1600);
  });

  /* ── Navbar: solid background on scroll ────────────────────────── */
  var navbar = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on init in case the page is already scrolled

  /* ── Hamburger / mobile menu ────────────────────────────────────── */
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenuOpen(open) {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', function () {
    setMenuOpen(!mobileMenu.classList.contains('open'));
  });

  // Close when a nav link is clicked
  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () { setMenuOpen(false); });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  /* ── Smooth scroll for all anchor links ────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        // Close mobile menu if open
        if (mobileMenu.classList.contains('open')) setMenuOpen(false);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Scroll reveal (Intersection Observer) ──────────────────────── */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ── Language switcher ──────────────────────────────────────────── */
  // BUG FIX: clicking a lang button now syncs ALL buttons with the same
  // data-lang across both the navbar and the mobile menu, keeping them
  // in sync rather than leaving the other set with no active state.
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selectedLang = this.getAttribute('data-lang');

      // Deactivate every lang button on the page
      document.querySelectorAll('.lang-btn').forEach(function (b) {
        b.classList.remove('active');
      });

      // Activate all buttons that share the same data-lang value
      // (covers both navbar set and mobile menu set simultaneously)
      document.querySelectorAll('.lang-btn[data-lang="' + selectedLang + '"]').forEach(function (b) {
        b.classList.add('active');
      });
    });
  });

}());
