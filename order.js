/**
 * Sweet Crumbs - Order Page JavaScript
 * Cart display, quantity controls, checkout form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  initCheckoutForm();
});

/**
 * Render cart from localStorage
 */
function renderCart() {
  const cart = getCart();
  const emptyEl = document.getElementById('cartEmpty');
  const contentEl = document.getElementById('cartContent');
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const checkoutSection = document.getElementById('checkoutSection');
  const successEl = document.getElementById('orderSuccess');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    contentEl.style.display = 'none';
    checkoutSection.style.display = 'none';
    successEl.classList.remove('is-visible');
    return;
  }

  emptyEl.style.display = 'none';
  contentEl.style.display = 'block';
  checkoutSection.style.display = 'block';

  let total = 0;
  itemsEl.innerHTML = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    return `
      <div class="order-cart__item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="order-cart__item-image">
        <div class="order-cart__item-details">
          <div class="order-cart__item-name">${item.name}</div>
          <div class="order-cart__item-price">${formatPrice(item.price)} each</div>
        </div>
        <div class="order-cart__item-actions">
          <div class="order-cart__qty">
            <button type="button" data-id="${item.id}" data-action="decrease" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-id="${item.id}" data-action="increase" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="order-cart__remove" data-id="${item.id}" aria-label="Remove from cart">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  totalEl.textContent = formatPrice(total);

  // Attach event listeners
  itemsEl.querySelectorAll('[data-action="decrease"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === btn.dataset.id);
      if (item) updateCartItem(item.id, item.quantity - 1);
      renderCart();
    });
  });

  itemsEl.querySelectorAll('[data-action="increase"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === btn.dataset.id);
      if (item) updateCartItem(item.id, item.quantity + 1);
      renderCart();
    });
  });

  itemsEl.querySelectorAll('.order-cart__remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.id);
      renderCart();
    });
  });
}

/**
 * Checkout form validation and submit
 */
function initCheckoutForm() {
  const form = document.getElementById('checkoutForm');
  const nameInput = document.getElementById('checkout-name');
  const emailInput = document.getElementById('checkout-email');
  const phoneInput = document.getElementById('checkout-phone');
  const addressInput = document.getElementById('checkout-address');
  const errors = {
    name: document.getElementById('errorName'),
    email: document.getElementById('errorEmail'),
    phone: document.getElementById('errorPhone'),
    address: document.getElementById('errorAddress'),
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

    const phone = phoneInput.value.trim();
    if (!phone) {
      setError('phone', 'Please enter your phone number.');
      valid = false;
    }

    const address = addressInput.value.trim();
    if (!address) {
      setError('address', 'Please enter the pickup address.');
      valid = false;
    }

    if (!valid) return;

    const cart = getCart();
    if (cart.length === 0) {
      setError('name', 'Your cart is empty. Add items from the menu first.');
      return;
    }

    clearCart();
    document.getElementById('checkoutSection').style.display = 'none';
    document.getElementById('orderSuccess').classList.add('is-visible');
    document.querySelector('.order-cart').style.display = 'none';
  });
}
