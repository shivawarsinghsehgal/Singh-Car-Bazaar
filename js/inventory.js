/**
 * SINGH CAR BAZAR — INTERACTIVE INVENTORY FILTERING & VEHICLE DETAIL MODAL
 * Pure Vanilla JavaScript
 */
(function (global) {
  'use strict';

  var ARROW_TR_SVG =
    '<svg class="scb-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  var WA_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  var CHECK_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  var state = {
    searchQuery: '',
    priceRange: 'all',
    fuelFilter: 'All',
    sortBy: 'featured',
    hideSold: false,
    activeVehicle: null,
    activeImgIdx: 0,
  };

  function getFilteredVehicles() {
    var list = (global.SCB && global.SCB.INVENTORY_VEHICLES) || [];
    var query = state.searchQuery.trim().toLowerCase();

    var filtered = list.filter(function (v) {
      if (state.hideSold && v.status === 'sold') return false;

      if (query) {
        var hay = (v.brand + ' ' + v.model + ' ' + v.colour + ' ' + v.year).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }

      if (state.fuelFilter !== 'All' && v.fuelType !== state.fuelFilter) {
        return false;
      }

      if (state.priceRange === 'under-15' && v.priceInr >= 1500000) return false;
      if (
        state.priceRange === '15-to-25' &&
        (v.priceInr < 1500000 || v.priceInr > 2500000)
      ) {
        return false;
      }
      if (state.priceRange === 'above-25' && v.priceInr <= 2500000) return false;

      return true;
    });

    if (state.sortBy === 'price-asc') {
      return filtered.slice().sort(function (a, b) {
        return a.priceInr - b.priceInr;
      });
    }
    if (state.sortBy === 'price-desc') {
      return filtered.slice().sort(function (a, b) {
        return b.priceInr - a.priceInr;
      });
    }
    return filtered.slice().sort(function (a, b) {
      if (a.status === b.status) return 0;
      return a.status === 'sold' ? 1 : -1;
    });
  }

  function hasActiveFilters() {
    return (
      state.searchQuery.trim() !== '' ||
      state.priceRange !== 'all' ||
      state.fuelFilter !== 'All' ||
      state.sortBy !== 'featured' ||
      state.hideSold
    );
  }

  function renderInventory() {
    var grid = document.getElementById('inventory-grid');
    var emptyState = document.getElementById('inventory-empty');
    var countEl = document.getElementById('inventory-count');
    var resetBtn = document.getElementById('inventory-reset-btn');
    if (!grid || !global.SCB) return;

    var allVehicles = global.SCB.INVENTORY_VEHICLES;
    var vehicles = getFilteredVehicles();

    if (countEl) {
      countEl.textContent = 'Showing ' + vehicles.length + ' of ' + allVehicles.length;
    }
    if (resetBtn) {
      resetBtn.hidden = !hasActiveFilters();
    }

    if (vehicles.length === 0) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    grid.hidden = false;
    if (emptyState) emptyState.hidden = true;

    var html = vehicles
      .map(function (v) {
        var isSold = v.status === 'sold';
        var fullName = v.year + ' ' + v.brand + ' ' + v.model;
        var waUrl = global.SCB.buildWhatsAppUrl(
          global.SCB.buildVehicleWhatsAppMessage(fullName, 'enquire')
        );
        var esc = global.SCB.escapeHtml;

        return (
          '<article class="scb-inv-card scb-hover-group' +
          (isSold ? ' is-sold' : '') +
          '">' +
          '<button type="button" class="scb-inv-card__img-btn" data-open-vehicle="' +
          esc(v.id) +
          '" aria-label="View details for ' +
          esc(fullName) +
          '">' +
          '<img src="' +
          esc(v.images[0]) +
          '" alt="' +
          esc(fullName + ' in ' + v.colour) +
          '" loading="lazy" class="scb-img-zoom" />' +
          (isSold
            ? '<div class="scb-sold-overlay"><span class="scb-sold-badge">SOLD</span></div>'
            : '') +
          '</button>' +
          '<div class="scb-inv-card__body">' +
          '<div>' +
          '<div class="scb-card-meta-row">' +
          '<span class="scb-text-crimson">' +
          esc(v.brand + ' · ' + v.year) +
          '</span>' +
          '<span class="' +
          (isSold ? 'scb-text-crimson' : 'scb-text-blue') +
          '">' +
          (isSold ? 'Sold' : 'Showroom Listing') +
          '</span>' +
          '</div>' +
          '<div class="scb-inv-card__head">' +
          '<h3 class="scb-inv-card__title">' +
          esc(v.model) +
          '</h3>' +
          '<span class="scb-inv-card__price tabular-nums">' +
          esc(global.SCB.formatIndianPrice(v.priceInr)) +
          '</span>' +
          '</div>' +
          '<div class="scb-inv-specs">' +
          '<div class="scb-inv-specs__item"><span class="scb-inv-specs__k">Driven</span><span class="scb-inv-specs__v tabular-nums">' +
          esc(global.SCB.formatKilometres(v.kilometres)) +
          '</span></div>' +
          '<div class="scb-inv-specs__item"><span class="scb-inv-specs__k">Fuel</span><span class="scb-inv-specs__v">' +
          esc(v.fuelType) +
          '</span></div>' +
          '<div class="scb-inv-specs__item"><span class="scb-inv-specs__k">Gearbox</span><span class="scb-inv-specs__v">' +
          esc(v.transmission) +
          '</span></div>' +
          '<div class="scb-inv-specs__item"><span class="scb-inv-specs__k">Colour</span><span class="scb-inv-specs__v">' +
          esc(v.colour) +
          '</span></div>' +
          '</div>' +
          '</div>' +
          '<div class="scb-inv-card__foot">' +
          '<span class="scb-inv-card__owner">' +
          esc(v.ownership) +
          '</span>' +
          '<div class="scb-inv-card__btns">' +
          (!isSold
            ? '<a href="' +
              esc(waUrl) +
              '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ' +
              esc(v.brand + ' ' + v.model) +
              '" class="scb-btn scb-btn-emerald scb-inv-card__wa">' +
              WA_SVG +
              '</a>'
            : '') +
          '<button type="button" data-open-vehicle="' +
          esc(v.id) +
          '" class="scb-btn scb-btn-icon-tr scb-inv-card__detail-btn ' +
          (isSold ? 'scb-btn-outline' : 'scb-btn-royal') +
          '"><span>' +
          (isSold ? 'Record' : 'Details') +
          '</span>' +
          ARROW_TR_SVG +
          '</button>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.innerHTML = html;
  }

  function renderModalGallery() {
    var v = state.activeVehicle;
    if (!v) return;

    var mainImg = document.getElementById('vm-main-img');
    var prevBtn = document.getElementById('vm-prev-img');
    var nextBtn = document.getElementById('vm-next-img');
    var thumbsWrap = document.getElementById('vm-thumbs');
    var isSold = v.status === 'sold';
    var fullName = v.year + ' ' + v.brand + ' ' + v.model;

    if (mainImg) {
      mainImg.src = v.images[state.activeImgIdx] || v.images[0];
      mainImg.alt = fullName + ' photograph ' + (state.activeImgIdx + 1);
      mainImg.style.filter = isSold ? 'grayscale(55%)' : '';
      mainImg.style.opacity = isSold ? '0.85' : '1';
    }

    var multi = v.images.length > 1;
    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;

    if (thumbsWrap) {
      if (!multi) {
        thumbsWrap.hidden = true;
        thumbsWrap.innerHTML = '';
      } else {
        thumbsWrap.hidden = false;
        thumbsWrap.innerHTML = v.images
          .map(function (src, idx) {
            return (
              '<button type="button" class="scb-modal-thumb' +
              (idx === state.activeImgIdx ? ' is-active' : '') +
              '" data-thumb-idx="' +
              idx +
              '" aria-label="View image ' +
              (idx + 1) +
              '"><img src="' +
              global.SCB.escapeHtml(src) +
              '" alt="" /></button>'
            );
          })
          .join('');
      }
    }
  }

  function openVehicleModal(vehicleId) {
    var list = (global.SCB && global.SCB.INVENTORY_VEHICLES) || [];
    var vehicle = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === vehicleId) {
        vehicle = list[i];
        break;
      }
    }
    if (!vehicle) return;

    state.activeVehicle = vehicle;
    state.activeImgIdx = 0;

    var backdrop = document.getElementById('vehicle-detail-modal');
    if (!backdrop) return;

    var isSold = vehicle.status === 'sold';
    var fullName = vehicle.year + ' ' + vehicle.brand + ' ' + vehicle.model;
    var esc = global.SCB.escapeHtml;

    var brandEl = document.getElementById('vm-brand');
    var soldTagEl = document.getElementById('vm-sold-tag');
    var soldOverlayEl = document.getElementById('vm-sold-overlay');
    var titleEl = document.getElementById('vehicle-detail-title');
    var priceLabelEl = document.getElementById('vm-price-label');
    var priceEl = document.getElementById('vm-price');
    var drivetrainEl = document.getElementById('vm-drivetrain');
    var overviewEl = document.getElementById('vm-overview');
    var specsEl = document.getElementById('vm-specs');
    var highlightsEl = document.getElementById('vm-highlights');
    var actionsEl = document.getElementById('vm-actions');

    if (brandEl) brandEl.textContent = vehicle.brand;
    if (soldTagEl) soldTagEl.hidden = !isSold;
    if (soldOverlayEl) soldOverlayEl.hidden = !isSold;
    if (titleEl) titleEl.textContent = fullName;
    if (priceLabelEl) priceLabelEl.textContent = isSold ? 'Status' : 'Reference Price';
    if (priceEl) {
      priceEl.textContent = isSold
        ? 'Sold'
        : global.SCB.formatIndianPrice(vehicle.priceInr);
      priceEl.style.color = isSold ? 'var(--scb-crimson)' : 'var(--scb-blue)';
    }
    if (drivetrainEl) {
      drivetrainEl.textContent = vehicle.fuelType + ' · ' + vehicle.transmission;
    }
    if (overviewEl) overviewEl.textContent = vehicle.description;

    var specs = [
      { label: 'Manufacturer', value: vehicle.brand },
      { label: 'Model', value: vehicle.model },
      { label: 'Manufacturing Year', value: String(vehicle.year) },
      { label: 'Kilometres Driven', value: global.SCB.formatKilometres(vehicle.kilometres) },
      { label: 'Fuel Type', value: vehicle.fuelType },
      { label: 'Transmission', value: vehicle.transmission },
      { label: 'Ownership History', value: vehicle.ownership },
      { label: 'Exterior Colour', value: vehicle.colour },
    ];

    if (specsEl) {
      specsEl.innerHTML = specs
        .map(function (s) {
          return (
            '<div class="scb-modal-spec-item"><dt>' +
            esc(s.label) +
            '</dt><dd class="tabular-nums">' +
            esc(s.value) +
            '</dd></div>'
          );
        })
        .join('');
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = vehicle.highlights
        .map(function (h) {
          return '<li>' + CHECK_SVG + '<span>' + esc(h) + '</span></li>';
        })
        .join('');
    }

    var enquireHref = global.SCB.buildWhatsAppUrl(
      isSold
        ? 'Hello Singh Car Bazar, I saw the sold ' +
            fullName +
            ' on your website. Please let me know if a similar vehicle becomes available.'
        : global.SCB.buildVehicleWhatsAppMessage(fullName, 'enquire')
    );
    var testDriveHref = global.SCB.buildWhatsAppUrl(
      global.SCB.buildVehicleWhatsAppMessage(fullName, 'test-drive')
    );

    if (actionsEl) {
      var btnsHtml = '';
      if (!isSold) {
        btnsHtml +=
          '<a href="' +
          esc(enquireHref) +
          '" target="_blank" rel="noopener noreferrer" class="scb-btn scb-btn-emerald" style="width:100%;padding:14px 20px;"><span>WhatsApp Enquiry</span></a>' +
          '<a href="' +
          esc(testDriveHref) +
          '" target="_blank" rel="noopener noreferrer" class="scb-btn scb-btn-crimson" style="width:100%;padding:12px 20px;"><span>Request Test Drive / Viewing</span></a>';
      } else {
        btnsHtml +=
          '<a href="' +
          esc(enquireHref) +
          '" target="_blank" rel="noopener noreferrer" class="scb-btn scb-btn-royal" style="width:100%;padding:14px 20px;"><span>Enquire About Similar Vehicles</span></a>';
      }
      btnsHtml +=
        '<a href="' +
        esc(global.SCB.BUSINESS.phoneHref) +
        '" class="scb-btn scb-btn-outline" style="width:100%;padding:12px 20px;"><span>Call Dealership · ' +
        esc(global.SCB.BUSINESS.phoneDisplay) +
        '</span></a>';
      actionsEl.innerHTML = btnsHtml;
    }

    renderModalGallery();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVehicleModal() {
    var backdrop = document.getElementById('vehicle-detail-modal');
    if (!backdrop || !state.activeVehicle) return;
    state.activeVehicle = null;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function resetFilters() {
    state.searchQuery = '';
    state.priceRange = 'all';
    state.fuelFilter = 'All';
    state.sortBy = 'featured';
    state.hideSold = false;

    var searchInput = document.getElementById('inventory-search');
    var priceSelect = document.getElementById('inventory-price');
    var sortSelect = document.getElementById('inventory-sort');
    var soldBtn = document.getElementById('inventory-sold-toggle');
    var fuelBtns = document.querySelectorAll('[data-fuel-option]');

    if (searchInput) searchInput.value = '';
    if (priceSelect) priceSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    if (soldBtn) {
      soldBtn.classList.remove('is-active');
      soldBtn.textContent = 'Include Sold';
    }
    fuelBtns.forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-fuel-option') === 'All');
    });

    renderInventory();
  }

  function initInventory() {
    var searchInput = document.getElementById('inventory-search');
    var priceSelect = document.getElementById('inventory-price');
    var sortSelect = document.getElementById('inventory-sort');
    var soldBtn = document.getElementById('inventory-sold-toggle');
    var resetBtn = document.getElementById('inventory-reset-btn');
    var clearEmptyBtn = document.getElementById('inventory-clear-empty');
    var fuelBtns = document.querySelectorAll('[data-fuel-option]');
    var grid = document.getElementById('inventory-grid');

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        renderInventory();
      });
    }

    if (priceSelect) {
      priceSelect.addEventListener('change', function (e) {
        state.priceRange = e.target.value;
        renderInventory();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        state.sortBy = e.target.value;
        renderInventory();
      });
    }

    if (soldBtn) {
      soldBtn.addEventListener('click', function () {
        state.hideSold = !state.hideSold;
        soldBtn.classList.toggle('is-active', state.hideSold);
        soldBtn.textContent = state.hideSold ? 'Available Only' : 'Include Sold';
        renderInventory();
      });
    }

    fuelBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fuelFilter = btn.getAttribute('data-fuel-option') || 'All';
        fuelBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderInventory();
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
    if (clearEmptyBtn) clearEmptyBtn.addEventListener('click', resetFilters);

    if (grid) {
      grid.addEventListener('click', function (e) {
        var trigger =
          e.target && e.target.closest ? e.target.closest('[data-open-vehicle]') : null;
        if (!trigger) return;
        openVehicleModal(trigger.getAttribute('data-open-vehicle'));
      });
    }

    // Modal controls
    var backdrop = document.getElementById('vehicle-detail-modal');
    var closeBtn = document.getElementById('vm-close-btn');
    var prevBtn = document.getElementById('vm-prev-img');
    var nextBtn = document.getElementById('vm-next-img');
    var thumbsWrap = document.getElementById('vm-thumbs');

    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeVehicleModal();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeVehicleModal);
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (!state.activeVehicle || state.activeVehicle.images.length < 2) return;
        var len = state.activeVehicle.images.length;
        state.activeImgIdx = (state.activeImgIdx - 1 + len) % len;
        renderModalGallery();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!state.activeVehicle || state.activeVehicle.images.length < 2) return;
        var len = state.activeVehicle.images.length;
        state.activeImgIdx = (state.activeImgIdx + 1) % len;
        renderModalGallery();
      });
    }
    if (thumbsWrap) {
      thumbsWrap.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('[data-thumb-idx]') : null;
        if (!btn) return;
        state.activeImgIdx = Number(btn.getAttribute('data-thumb-idx')) || 0;
        renderModalGallery();
      });
    }

    global.addEventListener('keydown', function (e) {
      if (!state.activeVehicle) return;
      if (e.key === 'Escape') closeVehicleModal();
      if (e.key === 'ArrowRight' && state.activeVehicle.images.length > 1) {
        state.activeImgIdx = (state.activeImgIdx + 1) % state.activeVehicle.images.length;
        renderModalGallery();
      }
      if (e.key === 'ArrowLeft' && state.activeVehicle.images.length > 1) {
        var len = state.activeVehicle.images.length;
        state.activeImgIdx = (state.activeImgIdx - 1 + len) % len;
        renderModalGallery();
      }
    });

    renderInventory();
  }

  global.SCB = global.SCB || {};
  global.SCB.initInventory = initInventory;
})(window);
