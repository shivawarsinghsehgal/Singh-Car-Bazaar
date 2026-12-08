/**
 * SINGH CAR BAZAR — MAIN ENTRY & NAVBAR CONTROLLER
 * Pure Vanilla JavaScript — Zero Framework Runtime
 */
(function (global) {
  'use strict';

  function initNavbar() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawerLinks = document.querySelectorAll('#mobile-nav-drawer a, #brand-home-link');
    if (!header) return;

    var isOpen = false;

    function setDrawer(open) {
      isOpen = open;
      header.classList.toggle('is-open', isOpen);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute(
          'aria-label',
          isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
      }
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function onScroll() {
      header.classList.toggle('is-scrolled', global.scrollY > 24);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setDrawer(!isOpen);
      });
    }

    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (isOpen) setDrawer(false);
      });
    });

    global.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) setDrawer(false);
    });

    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function boot() {
    initNavbar();
    if (global.SCB) {
      if (global.SCB.initAnimations) global.SCB.initAnimations();
      if (global.SCB.initInventory) global.SCB.initInventory();
      if (global.SCB.initLightboxes) global.SCB.initLightboxes();
      if (global.SCB.initForms) global.SCB.initForms();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
