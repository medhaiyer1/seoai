/**
 * Sweet Crumbs - Cart Utilities
 * LocalStorage-based cart shared across Menu and Order pages
 */

const CART_KEY = 'sweetcrumbs_cart';

/**
 * Get cart from localStorage
 */
function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Save cart to localStorage
 */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/**
 * Add item to cart
 */
function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    cart.push({ ...item, quantity: item.quantity || 1 });
  }
  saveCart(cart);
  return cart;
}

/**
 * Update item quantity
 */
function updateCartItem(id, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return cart;
  if (quantity <= 0) {
    return removeFromCart(id);
  }
  item.quantity = quantity;
  saveCart(cart);
  return cart;
}

/**
 * Remove item from cart
 */
function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  return cart;
}

/**
 * Clear cart
 */
function clearCart() {
  saveCart([]);
}
