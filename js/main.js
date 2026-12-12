/**
 * Ali Bahadur — Digital Marketer Portfolio
 * Plain vanilla JavaScript (No frameworks, no build step)
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '923466462019';
  var EMAIL_ADDRESS = 'aleebahadur@gmail.com';

  /* ========================================================================
     1. Mobile Navigation Drawer
     ======================================================================== */
  var menuToggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      var nextState = !isExpanded;
      menuToggle.setAttribute('aria-expanded', String(nextState));
      menuToggle.setAttribute(
        'aria-label',
        nextState ? 'Close navigation menu' : 'Open navigation menu'
      );
      mobileNav.hidden = !nextState;
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        menuToggle.focus();
      }
    });

    // Close mobile menu when a link inside it is clicked
    var mobileLinks = mobileNav.querySelectorAll('a');
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener('click', function () {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    }
  }

  /* ========================================================================
     2. Graceful Missing-Image Handling (Hide space neatly on error)
     ======================================================================== */
  function hideMissingImage(img) {
    var wrapperId = img.getAttribute('data-hide-on-error');
    if (wrapperId) {
      var wrapper = document.getElementById(wrapperId);
      if (wrapper) {
        wrapper.hidden = true;
      }
    } else {
      img.style.display = 'none';
    }

    var heroGrid = document.getElementById('heroGrid');
    if (heroGrid) {
      heroGrid.classList.add('is-single-col');
    }

    var aboutGrid = document.getElementById('aboutGrid');
    if (aboutGrid) {
      aboutGrid.classList.add('is-single-col');
    }
  }

  var guardedImages = document.querySelectorAll('img[data-hide-on-error]');
  for (var j = 0; j < guardedImages.length; j++) {
    (function (img) {
      img.addEventListener('error', function () {
        hideMissingImage(img);
      });

      // Handle case where image already failed before JS ran
      if (img.complete && img.naturalWidth === 0) {
        hideMissingImage(img);
      }
    })(guardedImages[j]);
  }

  /* ========================================================================
     3. Contact Form Validation + WhatsApp / Email App Launchers
     ======================================================================== */
  var contactForm = document.getElementById('contactForm');
  var nameInput = document.getElementById('contactName');
  var serviceInput = document.getElementById('contactService');
  var messageInput = document.getElementById('contactMessage');

  var errorName = document.getElementById('errorName');
  var errorService = document.getElementById('errorService');
  var errorMessage = document.getElementById('errorMessage');

  var sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  var sendEmailBtn = document.getElementById('sendEmailBtn');

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function validateContactForm() {
    if (!nameInput || !serviceInput || !messageInput) return null;

    var nameVal = nameInput.value.trim();
    var serviceVal = serviceInput.value.trim();
    var messageVal = messageInput.value.trim();
    var isValid = true;

    if (!nameVal) {
      setFieldError(nameInput, errorName, 'Please enter your name.');
      isValid = false;
    } else {
      setFieldError(nameInput, errorName, '');
    }

    if (!serviceVal) {
      setFieldError(serviceInput, errorService, 'Please select a service.');
      isValid = false;
    } else {
      setFieldError(serviceInput, errorService, '');
    }

    if (!messageVal) {
      setFieldError(messageInput, errorMessage, 'Please write a short message.');
      isValid = false;
    } else {
      setFieldError(messageInput, errorMessage, '');
    }

    if (!isValid) {
      return null;
    }

    return {
      name: nameVal,
      service: serviceVal,
      message: messageVal,
    };
  }

  if (contactForm && nameInput && serviceInput && messageInput) {
    nameInput.addEventListener('input', function () {
      if (nameInput.value.trim()) setFieldError(nameInput, errorName, '');
    });

    serviceInput.addEventListener('change', function () {
      if (serviceInput.value.trim()) setFieldError(serviceInput, errorService, '');
    });

    messageInput.addEventListener('input', function () {
      if (messageInput.value.trim()) setFieldError(messageInput, errorMessage, '');
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
    });

    if (sendWhatsappBtn) {
      sendWhatsappBtn.addEventListener('click', function () {
        var data = validateContactForm();
        if (!data) return;

        var text =
          'Hello Ali Bahadur,\n' +
          'Name: ' +
          data.name +
          '\n' +
          'Service: ' +
          data.service +
          '\n' +
          'Message: ' +
          data.message;

        var whatsappUrl =
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

        var tempLink = document.createElement('a');
        tempLink.href = whatsappUrl;
        tempLink.target = '_blank';
        tempLink.rel = 'noopener noreferrer';
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);
      });
    }

    if (sendEmailBtn) {
      sendEmailBtn.addEventListener('click', function () {
        var data = validateContactForm();
        if (!data) return;

        var subject = 'Inquiry: ' + data.service + ' - ' + data.name;
        var body =
          'Hello Ali Bahadur,\n\n' +
          'Name: ' +
          data.name +
          '\n' +
          'Service Interested In: ' +
          data.service +
          '\n\n' +
          'Message:\n' +
          data.message;

        var mailtoUrl =
          'mailto:' +
          EMAIL_ADDRESS +
          '?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);

        window.location.href = mailtoUrl;
      });
    }
  }
})();
