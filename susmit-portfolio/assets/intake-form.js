/* Watermark: Nisarg Raval */
/* Client Intake Form — validates, then opens WhatsApp with the details pre-filled.
   Nothing is sent by this page: the visitor reviews the message in WhatsApp and presses Send. */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919327460949';   // country code + number, digits only

  var form = document.getElementById('intakeForm');
  if (!form) return;

  var status = form.querySelector('.intake-status');
  var fallback = form.querySelector('.intake-fallback');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function digits(v) { return (v.match(/\d/g) || []).length; }

  // Validation rules per field name. Return an empty string when valid.
  var rules = {
    name: function (v) {
      var t = v.trim();
      if (!t) return 'Please enter your name.';
      if (t.length < 2) return 'Your name should be at least 2 characters.';
      return '';
    },
    company_brand: function () { return ''; },
    email: function (v) {
      var t = v.trim();
      if (!t) return 'Please enter your email address.';
      if (!EMAIL_RE.test(t)) return 'Please enter a valid email address, like name@example.com.';
      return '';
    },
    phone: function (v) {
      var t = v.trim();
      if (!t) return '';                          // optional
      if (!/^\+?[0-9\s().-]+$/.test(t) || digits(t) < 7) {
        return 'Please enter a valid phone number, or leave this blank.';
      }
      return '';
    }
  };

  function fieldFor(name) { return form.elements.namedItem(name); }

  function setFieldError(name, message) {
    var input = fieldFor(name);
    var err = document.getElementById('err-' + name);
    if (!input || !err) return;
    err.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.classList.toggle('is-invalid', !!message);
  }

  function validateField(name) {
    var message = rules[name](fieldFor(name).value || '');
    setFieldError(name, message);
    return !message;
  }

  function validateAll() {
    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      if (!validateField(name) && !firstBad) firstBad = fieldFor(name);
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function setStatus(text, type) {
    status.textContent = text;
    status.className = 'intake-status' + (type ? ' is-' + type : '');
  }

  function buildMessage() {
    function value(name) { return fieldFor(name).value.trim() || 'Not provided'; }
    return [
      'Hello Susmit, I would like to discuss a project.',
      '',
      'Name: ' + value('name'),
      'Company / Brand: ' + value('company_brand'),
      'Email: ' + value('email'),
      'Phone: ' + value('phone')
    ].join('\n');
  }

  // Validate a field once the person leaves it, and again as they correct it.
  Object.keys(rules).forEach(function (name) {
    var input = fieldFor(name);
    input.addEventListener('blur', function () { if (input.value) validateField(name); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(name);
      fallback.hidden = true;                     // an older link would carry the old details
      setStatus('', '');
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    fallback.hidden = true;
    if (!validateAll()) {
      setStatus('Please fix the highlighted fields and try again.', 'error');
      return;
    }
    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildMessage());
    // opened directly inside the click, so pop-up blockers allow it
    var win = window.open(url, '_blank');
    if (win) win.opener = null;
    fallback.href = url;
    fallback.hidden = false;
    setStatus(win
      ? 'WhatsApp is opening with your details filled in. Press Send there to deliver the message.'
      : 'Your browser blocked the new tab. Use the link below, then press Send in WhatsApp.', 'success');
  });
})();
