/* Client Intake Form — validates, submits to Formspree with fetch, and reports the real outcome.
   The form posts to Formspree, which delivers the email to the recipient configured in the Formspree dashboard. */
(function () {
  'use strict';

  var form = document.getElementById('intakeForm');
  if (!form || !window.fetch || !window.FormData) return;

  var submitBtn = form.querySelector('.intake-submit');
  var againBtn = form.querySelector('.intake-again');
  var label = form.querySelector('.intake-label');
  var busy = form.querySelector('.intake-busy');
  var status = form.querySelector('.intake-status');

  var submitting = false;   // true while a request is in flight
  var sent = false;         // true after Formspree confirms; locks the form until "Send another"
  var TIMEOUT_MS = 25000;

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
    },
    website_social: function (v) {
      var t = v.trim();
      if (!t) return '';                          // optional
      if (/\s/.test(t)) return 'Please enter a link or handle without spaces.';
      return '';
    },
    project_description: function (v) {
      var t = v.trim();
      if (!t) return 'Please describe your project.';
      if (t.length < 10) return 'Please give a little more detail (at least 10 characters).';
      return '';
    }
  };

  function fieldFor(name) { return form.elements.namedItem(name); }
  function errorFor(name) { return document.getElementById('err-' + name); }

  function setFieldError(name, message) {
    var input = fieldFor(name);
    var err = errorFor(name);
    if (!input || !err) return;
    err.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.classList.toggle('is-invalid', !!message);
  }

  function validateField(name) {
    var input = fieldFor(name);
    if (!input || !rules[name]) return true;
    var message = rules[name](input.value || '');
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

  // Validate a field once the person leaves it, and again as they correct it.
  Object.keys(rules).forEach(function (name) {
    var input = fieldFor(name);
    if (!input) return;
    input.addEventListener('blur', function () { if (input.value) validateField(name); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  function setStatus(text, type) {
    status.textContent = text;
    status.className = 'intake-status' + (type ? ' is-' + type : '');
  }

  function setBusy(on) {
    submitting = on;
    submitBtn.disabled = on || sent;
    submitBtn.setAttribute('aria-busy', on ? 'true' : 'false');
    label.hidden = on;
    busy.hidden = !on;
  }

  function lockAfterSuccess() {
    sent = true;
    submitBtn.hidden = true;
    againBtn.hidden = false;
    form.classList.add('is-sent');
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && el.name !== '_gotcha') el.disabled = true;
    });
  }

  function unlock() {
    sent = false;
    form.classList.remove('is-sent');
    Array.prototype.forEach.call(form.elements, function (el) { el.disabled = false; });
    submitBtn.hidden = false;
    againBtn.hidden = true;
    form.reset();
    Object.keys(rules).forEach(function (name) { setFieldError(name, ''); });
    setStatus('', '');
    fieldFor('name').focus();
  }

  // Turn Formspree's error payload into a sentence the person can act on.
  function messageFromResponse(res, data) {
    if (data && Array.isArray(data.errors) && data.errors.length) {
      var first = data.errors[0];
      if (first && first.message) return 'Your response could not be submitted: ' + first.message + '. Please correct it and try again.';
    }
    if (res.status === 429) return 'Too many submissions were sent from this connection. Please wait a few minutes and try again.';
    if (res.status === 403) return 'This form is not accepting submissions from this website right now. Please use the links above to contact me.';
    if (res.status >= 500) return 'The form service is having trouble right now. Please try again in a few minutes.';
    return 'Your response could not be submitted. Please check your details and try again.';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (submitting || sent) return;                 // duplicate-submission guard

    setStatus('', '');
    if (!validateAll()) {
      setStatus('Please fix the highlighted fields and try again.', 'error');
      return;
    }

    setBusy(true);
    setStatus('Sending your intake…', 'pending');

    var controller = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, TIMEOUT_MS);
    var body = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: body,
      headers: { 'Accept': 'application/json' },
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        var failed = !res.ok || (data && (data.error || data.errors));
        if (failed) {
          var error = new Error('formspree');
          error.message_for_user = messageFromResponse(res, data);
          throw error;
        }
        // Formspree answered with a success status and no error payload: the submission is confirmed.
        clearTimeout(timer);
        setBusy(false);
        lockAfterSuccess();
        setStatus('Thank you! Your response has been submitted successfully.', 'success');
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }).catch(function (err) {
      clearTimeout(timer);
      setBusy(false);
      if (err && err.message_for_user) {
        setStatus(err.message_for_user, 'error');
      } else if (err && err.name === 'AbortError') {
        setStatus('The request timed out. Please check your connection and try again.', 'error');
      } else {
        setStatus('Could not reach the form service. Please check your connection and try again.', 'error');
      }
    });
  });

  againBtn.addEventListener('click', unlock);
})();
