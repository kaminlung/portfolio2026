/* Ka-Min Lung — Portfolio
   1. Appear animations (on load + on scroll, once)
   2. Phone navigation menu (≤ 809.98px)
*/
(function () {
  'use strict';

  /* ---------- 1. Appear animations ---------- */
  var reveals = document.querySelectorAll('.reveal');

  // Elements marked data-reveal="load" animate straight away
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.querySelectorAll('.reveal[data-reveal="load"]').forEach(function (el) {
        el.classList.add('is-visible');
      });
    });
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });

    reveals.forEach(function (el) {
      if (el.dataset.reveal !== 'load') io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 2. Phone navigation ---------- */
  var nav = document.getElementById('nav');
  if (!nav) return;

  var burger = nav.querySelector('.nav__burger');
  var top = nav.querySelector('.nav__top');
  var phone = window.matchMedia('(max-width: 809.98px)');
  var CLOSED = 64;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.style.height = open
      ? Math.min(nav.scrollHeight, window.innerHeight) + 'px'
      : CLOSED + 'px';
  }

  // The whole top bar toggles the menu on phone
  top.addEventListener('click', function (e) {
    if (!phone.matches) return;
    if (e.target.closest('.nav__avatar')) return; // avatar still links home
    setOpen(!nav.classList.contains('is-open'));
  });

  // Close after picking a link
  nav.querySelectorAll('.nav__links a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (phone.matches) setOpen(false);
    });
  });

  // Reset when leaving the phone breakpoint
  phone.addEventListener('change', function () {
    nav.classList.remove('is-open');
    nav.style.height = '';
    burger.setAttribute('aria-expanded', 'false');
  });
})();
