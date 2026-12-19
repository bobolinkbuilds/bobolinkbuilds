// Collapse the mobile menu after selecting a page section.
document.querySelectorAll('#nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const nav = document.getElementById('nav');
    if (nav.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false }).hide();
    }
  });
});

(() => {
  const lightbox = document.getElementById('project-lightbox');
  const expanded = lightbox.querySelector('img');
  const caption = document.getElementById('project-lightbox-caption');
  let activeThumbnail;
  document.querySelectorAll('.project-photo').forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      expanded.src = thumbnail.currentSrc || thumbnail.src;
      expanded.classList.toggle('mural-contrast', thumbnail.classList.contains('mural-contrast'));
      expanded.alt = thumbnail.alt;
      caption.textContent = thumbnail.alt;
      activeThumbnail = button;
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.project-lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      const bounds = lightbox.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
    }
  });
  lightbox.addEventListener('close', () => {
    expanded.removeAttribute('src');
    expanded.classList.remove('mural-contrast');
    expanded.alt = '';
    if (activeThumbnail) activeThumbnail.focus();
  });
})();


// Preselect the matching project type when a specialty discussion link is used.
document.querySelectorAll('[data-inquiry-topic]').forEach(link => {
  link.addEventListener('click', () => {
    const topic = document.getElementById('inquiry-topic');
    if (topic) topic.value = link.dataset.inquiryTopic;
  });
});


// Conditional contact requirements. Email format is checked on blur or submission,
// never while the visitor is entering an address.
(() => {
  const form = document.getElementById('inquiry-form');
  const method = document.getElementById('inquiry-method');
  const phone = document.getElementById('inquiry-phone');
  const email = document.getElementById('inquiry-email');
  const emailStatus = document.getElementById('inquiry-email-status');
  const phoneStatus = document.getElementById('inquiry-phone-status');
  const error = document.getElementById('inquiry-email-error');
  if (!form || !method || !phone || !email || !emailStatus || !phoneStatus || !error) return;

  // A detached input uses the browser's email syntax rules without showing native
  // type-mismatch messages on the visible field while the visitor is typing.
  const emailProbe = document.createElement('input');
  emailProbe.type = 'email';

  const clearEmailError = () => {
    error.textContent = '';
    email.removeAttribute('aria-invalid');
  };

  const update = () => {
    email.required = true;
    phone.required = method.value === 'Phone call' || method.value === 'Text message';
    emailStatus.textContent = email.required ? '(required)' : '(optional)';
    phoneStatus.textContent = phone.required ? '(required)' : '(optional)';
    clearEmailError();
  };

  const emailProblem = () => {
    const value = email.value.trim();
    if (!value) return email.required ? 'Please enter your email address.' : '';
    emailProbe.value = value;
    return emailProbe.validity.typeMismatch ? 'Please enter a valid email address.' : '';
  };

  const validateEmail = () => {
    const problem = emailProblem();
    error.textContent = problem;
    if (problem) email.setAttribute('aria-invalid', 'true');
    else email.removeAttribute('aria-invalid');
    return !problem;
  };

  method.addEventListener('change', update);
  email.addEventListener('input', clearEmailError);
  email.addEventListener('blur', validateEmail);
  form.addEventListener('submit', event => {
    if (!validateEmail()) {
      event.preventDefault();
      email.focus();
    } else {
      email.value = email.value.trim();
    }
  });
  update();
})();
