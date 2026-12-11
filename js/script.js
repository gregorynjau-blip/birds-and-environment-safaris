/* Shared navigation and small accessibility enhancements. */
(function () {
  'use strict';
  function initNavigation() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var nav = header.querySelector('nav.site-nav');
    if (!nav) return;
    var wrap = header.querySelector('.nav-wrap') || nav.parentElement || header;
    var toggle = header.querySelector('.menu-toggle');

    if (!toggle) {
      toggle = document.createElement('button');
      toggle.className = 'menu-toggle';
      toggle.type = 'button';
      toggle.textContent = '☰';
      toggle.setAttribute('aria-label', 'Open navigation menu');
      toggle.setAttribute('aria-expanded', 'false');
      wrap.insertBefore(toggle, nav);
    }

    /* Remove legacy inline toggles so the accessible handler below is the only one. */
    toggle.removeAttribute('onclick');

    function setOpen(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      toggle.textContent = open ? '×' : '☰';
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a[href]').forEach(function (link) {
      var target = link.getAttribute('href');
      if (target && !target.startsWith('http') && !target.startsWith('mailto:') &&
          !target.startsWith('tel:') && !target.startsWith('#')) {
        var current = location.pathname.split('/').pop() || 'index.html';
        if (target.split('?')[0] === current) link.classList.add('active');
      }
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 900px)').matches) setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (window.matchMedia('(max-width: 900px)').matches &&
          !header.contains(event.target)) setOpen(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();