/**
 * SINGH CAR BAZAR — HAPPY CUSTOMERS & VISUAL SHOWCASE LIGHTBOXES
 * Pure Vanilla JavaScript with keyboard ArrowLeft / ArrowRight / Escape support
 */
(function (global) {
  'use strict';

  var activeItems = null;
  var activeIndex = 0;

  function renderLightbox() {
    if (!activeItems || !activeItems[activeIndex]) return;
    var item = activeItems[activeIndex];
    var counterEl = document.getElementById('scb-lightbox-counter');
    var imgEl = document.getElementById('scb-lightbox-img');
    var titleEl = document.getElementById('scb-lightbox-title');
    var captionEl = document.getElementById('scb-lightbox-caption');

    if (counterEl) {
      var cur = String(activeIndex + 1).padStart(2, '0');
      var tot = String(activeItems.length).padStart(2, '0');
      counterEl.textContent = item.category + ' · ' + cur + ' / ' + tot;
    }
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (captionEl) captionEl.textContent = item.caption;
  }

  function openLightbox(collectionKey, index) {
    var list =
      collectionKey === 'customers'
        ? global.SCB && global.SCB.HAPPY_CUSTOMERS
        : global.SCB && global.SCB.GALLERY_ITEMS;
    if (!list || !list.length) return;

    activeItems = list;
    activeIndex = Math.max(0, Math.min(index, list.length - 1));

    var modal = document.getElementById('scb-lightbox');
    if (!modal) return;

    renderLightbox();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var modal = document.getElementById('scb-lightbox');
    if (!modal || !activeItems) return;
    activeItems = null;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!activeItems) return;
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    renderLightbox();
  }

  function initLightboxes() {
    document.addEventListener('click', function (e) {
      var trigger =
        e.target && e.target.closest ? e.target.closest('[data-lightbox-group]') : null;
      if (!trigger) return;
      var group = trigger.getAttribute('data-lightbox-group');
      var idx = Number(trigger.getAttribute('data-lightbox-index')) || 0;
      openLightbox(group, idx);
    });

    var modal = document.getElementById('scb-lightbox');
    var closeBtn = document.getElementById('scb-lightbox-close');
    var prevBtn = document.getElementById('scb-lightbox-prev');
    var nextBtn = document.getElementById('scb-lightbox-next');

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeLightbox();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        stepLightbox(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        stepLightbox(1);
      });
    }

    global.addEventListener('keydown', function (e) {
      if (!activeItems) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }

  global.SCB = global.SCB || {};
  global.SCB.initLightboxes = initLightboxes;
})(window);
