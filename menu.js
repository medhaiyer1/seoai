/**
 * Sweet Crumbs - Menu Page JavaScript
 * Filtering, modal, add-to-cart, toast. Uses getProducts() for data.
 */

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  renderMenu('all');
  initModal();
});

let currentProduct = null;

function initFilters() {
  const container = document.getElementById('menuFilters');
  if (!container) return;

  container.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.className = `menu-filters__btn ${cat.id === 'all' ? 'menu-filters__btn--active' : ''}`;
    btn.textContent = cat.label;
    btn.setAttribute('data-category', cat.id);
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', cat.id === 'all' ? 'true' : 'false');
    container.appendChild(btn);
  });

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.menu-filters__btn');
    if (!btn) return;
    const category = btn.dataset.category;
    container.querySelectorAll('.menu-filters__btn').forEach(b => {
      b.classList.remove('menu-filters__btn--active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('menu-filters__btn--active');
    btn.setAttribute('aria-selected', 'true');
    renderMenu(category);
  });
}

function renderMenu(category) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items = getProducts();
  const filtered = category === 'all' ? items : items.filter(item => item.category === category);

  const PLACEHOLDER_IMG = 'https://placehold.co/400x300/f5c6cb/5c4a3a?text=Pastry';
  grid.innerHTML = filtered.map(item => `
    <article class="card menu-card" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="card__image" loading="lazy" referrerpolicy="no-referrer" decoding="async" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'">
      <div class="card__content">
        <h3 class="card__title">${item.name}</h3>
        <p class="card__desc">${item.shortDesc}</p>
        <div class="menu-card__footer">
          <span class="card__price">${formatPrice(item.price)}</span>
          <button class="btn btn-cart" data-id="${item.id}" aria-label="Add ${item.name} to cart">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.btn-cart')) openModal(card.dataset.id);
    });
  });

  grid.querySelectorAll('.btn-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addItemToCart(btn.dataset.id);
    });
  });
}

function addItemToCart(id) {
  const item = getProductById(id);
  if (!item) return;
  addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
  showToast('Added to cart!');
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

function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('productModal');
  const closeBtn = document.getElementById('modalClose');
  const addBtn = document.getElementById('modalAddToCart');

  if (!overlay || !modal) return;

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openModal(id) {
    const item = getProductById(id);
    if (!item) return;

    currentProduct = item;
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalImage').alt = item.name;
    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalPrice').textContent = formatPrice(item.price);
    document.getElementById('modalDesc').textContent = item.fullDesc;

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  window.openModal = openModal;

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });
  addBtn.addEventListener('click', () => {
    if (currentProduct) {
      addItemToCart(currentProduct.id);
      closeModal();
    }
  });
}
