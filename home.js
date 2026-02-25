/**
 * Sweet Crumbs - Home Page JavaScript
 * Testimonials carousel, newsletter form, scroll reveal
 */

document.addEventListener('DOMContentLoaded', () => {
  initTestimonialsCarousel();
  initNewsletterForm();
  initScrollReveal();
});

/**
 * Testimonials carousel - cycles through testimonials
 */
function initTestimonialsCarousel() {
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.testimonials__dot');

  if (testimonials.length === 0 || dots.length === 0) return;

  let currentIndex = 0;
  const total = testimonials.length;

  function showSlide(index) {
    currentIndex = (index + total) % total;
    testimonials.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle('testimonials__dot--active', i === currentIndex));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
  });

  let interval = setInterval(() => showSlide(currentIndex + 1), 5000);

  // Pause on hover
  const track = document.querySelector('.testimonials__track');
  if (track) {
    track.addEventListener('mouseenter', () => clearInterval(interval));
    track.addEventListener('mouseleave', () => {
      interval = setInterval(() => showSlide(currentIndex + 1), 5000);
    });
  }

  showSlide(0);
}

/**
 * Newsletter form validation and submit
 */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletter-email');
  const errorEl = document.getElementById('newsletterError');

  if (!form || !emailInput) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    errorEl.textContent = '';

    if (!email) {
      errorEl.textContent = 'Please enter your email address.';
      emailInput.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      emailInput.focus();
      return;
    }

    // Simulate success
    emailInput.value = '';
    showToast('Thank you for subscribing!');
  });
}

/**
 * Scroll reveal using Intersection Observer
 */
function initScrollReveal() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(
    '.featured__card, .about-preview__text, .about-preview__image, .testimonials__carousel, .gallery__grid img, .newsletter__inner'
  );

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // Add revealed styles via a style block or class
  const style = document.createElement('style');
  style.textContent = `
    .revealed { opacity: 1 !important; transform: translateY(0) !important; }
  `;
  document.head.appendChild(style);
}

/**
 * Show toast notification (shared utility)
 */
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

  setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}
