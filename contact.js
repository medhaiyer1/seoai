/**
 * Sweet Crumbs - Contact Page JavaScript
 * Form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const errors = {
    name: document.getElementById('contactErrorName'),
    email: document.getElementById('contactErrorEmail'),
    subject: document.getElementById('contactErrorSubject'),
    message: document.getElementById('contactErrorMessage'),
  };

  if (!form) return;

  function clearErrors() {
    Object.values(errors).forEach(el => { if (el) el.textContent = ''; });
  }

  function setError(field, message) {
    if (errors[field]) errors[field].textContent = message;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    const name = nameInput.value.trim();
    if (!name) {
      setError('name', 'Please enter your name.');
      valid = false;
    }

    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError('email', 'Please enter your email.');
      valid = false;
    } else if (!emailRegex.test(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    }

    const subject = subjectInput.value.trim();
    if (!subject) {
      setError('subject', 'Please enter a subject.');
      valid = false;
    }

    const message = messageInput.value.trim();
    if (!message) {
      setError('message', 'Please enter your message.');
      valid = false;
    }

    if (!valid) return;

    // Simulate success (no backend)
    form.reset();
    showToast('Message sent! We\'ll get back to you soon.');
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 3000);
}
