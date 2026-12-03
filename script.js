// Mobile nav toggle — shared across all pages
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('header nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });

    // Close menu after tapping a link (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Prayer request form — placeholder handling until connected to a backend
    var prayerForm = document.getElementById('prayer-form');
  if (prayerForm) {
    prayerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var confirmation = document.getElementById('prayer-confirmation');
      var button = prayerForm.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = 'Sending...';

      fetch(prayerForm.action, {
        method: 'POST',
        body: new FormData(prayerForm),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) { throw new Error('Failed'); }
          prayerForm.reset();
          confirmation.textContent = 'Thank you — your request has been received and our team will be praying with you.';
          confirmation.hidden = false;
        })
        .catch(function () {
          confirmation.textContent = 'Sorry, something went wrong. Please try again or email us directly.';
          confirmation.hidden = false;
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = 'Submit Request';
        });
    });
  }
});
