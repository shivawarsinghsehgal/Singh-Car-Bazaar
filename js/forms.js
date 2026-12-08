/**
 * SINGH CAR BAZAR — SELL YOUR CAR & CONTACT ENQUIRY FORM VALIDATION + WHATSAPP HANDOFF
 * Pure Vanilla JavaScript — Honest client-side WhatsApp preparation (no fake submissions)
 */
(function (global) {
  'use strict';

  function setFieldError(form, name, message) {
    var field = form.elements[name];
    var errEl = form.querySelector('[data-error-for="' + name + '"]');
    if (field) {
      field.classList.toggle('has-error', Boolean(message));
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  function initSellForm() {
    var form = document.getElementById('sell-car-form');
    var handoff = document.getElementById('sell-handoff');
    var handoffLink = document.getElementById('sell-handoff-link');
    if (!form) return;

    var fields = ['name', 'phone', 'manufacturer', 'model', 'year', 'kilometres'];

    form.addEventListener('input', function (e) {
      var target = e.target;
      if (target && target.name) {
        setFieldError(form, target.name, '');
      }
      if (handoff) handoff.hidden = true;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var values = {
        name: (form.elements.name.value || '').trim(),
        phone: (form.elements.phone.value || '').trim(),
        manufacturer: (form.elements.manufacturer.value || '').trim(),
        model: (form.elements.model.value || '').trim(),
        year: (form.elements.year.value || '').trim(),
        kilometres: (form.elements.kilometres.value || '').trim(),
        expectedPrice: (form.elements.expectedPrice.value || '').trim(),
        additionalInfo: (form.elements.additionalInfo.value || '').trim(),
      };

      var errors = {};
      if (!values.name) errors.name = 'Please enter your name.';
      if (values.phone.replace(/\D/g, '').length < 10) {
        errors.phone = 'Please enter a valid 10-digit phone number.';
      }
      if (!values.manufacturer) {
        errors.manufacturer = 'Please specify the car manufacturer.';
      }
      if (!values.model) errors.model = 'Please enter the car model.';
      var yearNum = Number(values.year);
      if (!values.year || isNaN(yearNum) || yearNum < 1995 || yearNum > 2027) {
        errors.year = 'Enter a valid manufacturing year.';
      }
      if (!values.kilometres) {
        errors.kilometres = 'Enter approximate kilometres driven.';
      }

      fields.forEach(function (f) {
        setFieldError(form, f, errors[f] || '');
      });

      if (Object.keys(errors).length > 0) return;

      var lines = [
        'Hello Singh Car Bazar, I would like to submit a Sell / Exchange Car enquiry:',
        '• Name: ' + values.name,
        '• Phone: ' + values.phone,
        '• Manufacturer: ' + values.manufacturer,
        '• Model: ' + values.model,
        '• Manufacturing Year: ' + values.year,
        '• Approx. Kilometres: ' + values.kilometres,
      ];
      if (values.expectedPrice) lines.push('• Expected Price: ' + values.expectedPrice);
      if (values.additionalInfo) lines.push('• Additional Info: ' + values.additionalInfo);

      var waUrl = global.SCB.buildWhatsAppUrl(lines.join('\n'));
      if (handoffLink) handoffLink.href = waUrl;
      if (handoff) handoff.hidden = false;
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-enquiry-form');
    var handoff = document.getElementById('contact-handoff');
    var handoffLink = document.getElementById('contact-handoff-link');
    if (!form) return;

    var fields = ['name', 'phone', 'message'];

    form.addEventListener('input', function (e) {
      var target = e.target;
      if (target && target.name) {
        setFieldError(form, target.name, '');
      }
      if (handoff) handoff.hidden = true;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var values = {
        name: (form.elements.name.value || '').trim(),
        phone: (form.elements.phone.value || '').trim(),
        interest: form.elements.interest.value || 'Buying a Pre-Owned Car',
        message: (form.elements.message.value || '').trim(),
      };

      var errors = {};
      if (!values.name) errors.name = 'Please enter your name.';
      if (values.phone.replace(/\D/g, '').length < 10) {
        errors.phone = 'Please enter a valid 10-digit phone number.';
      }
      if (!values.message) {
        errors.message = 'Please share a brief message so we can assist you.';
      }

      fields.forEach(function (f) {
        setFieldError(form, f, errors[f] || '');
      });

      if (Object.keys(errors).length > 0) return;

      var text = [
        'Hello Singh Car Bazar, I have an enquiry from your website:',
        '• Name: ' + values.name,
        '• Phone: ' + values.phone,
        '• Topic: ' + values.interest,
        '• Message: ' + values.message,
      ].join('\n');

      var waUrl = global.SCB.buildWhatsAppUrl(text);
      if (handoffLink) handoffLink.href = waUrl;
      if (handoff) handoff.hidden = false;
    });
  }

  global.SCB = global.SCB || {};
  global.SCB.initForms = function () {
    initSellForm();
    initContactForm();
  };
})(window);
