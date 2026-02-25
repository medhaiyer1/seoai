/**
 * Sweet Crumbs - Admin CRUD for Products
 * Create, Read, Update, Delete menu items via localStorage
 */

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initModal();
  initReset();
});

function renderProducts() {
  const grid = document.getElementById('adminGrid');
  if (!grid) return;

  const products = getProducts();
  grid.innerHTML = products.map(p => `
    <div class="admin-card" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" class="admin-card__image" loading="lazy">
      <div class="admin-card__content">
        <h3 class="admin-card__title">${p.name}</h3>
        <p class="admin-card__meta">${p.category} · ${formatPrice(p.price)}</p>
        <div class="admin-card__actions">
          <button type="button" class="btn btn-secondary btn-edit" data-id="${p.id}">Edit</button>
          <button type="button" class="btn btn-danger btn-delete" data-id="${p.id}">Delete</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
  grid.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteProductConfirm(btn.dataset.id));
  });
}

function initModal() {
  const overlay = document.getElementById('productModalOverlay');
  const form = document.getElementById('productForm');
  const cancelBtn = document.getElementById('modalCancel');
  const addBtn = document.getElementById('btnAdd');

  addBtn.addEventListener('click', () => openModal());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('productId').value;
    const data = {
      name: document.getElementById('productName').value.trim(),
      category: document.getElementById('productCategory').value,
      price: parseInt(document.getElementById('productPrice').value, 10) || 0,
      shortDesc: document.getElementById('productShortDesc').value.trim(),
      fullDesc: document.getElementById('productFullDesc').value.trim(),
      image: document.getElementById('productImage').value.trim(),
    };
    if (id) {
      updateProduct(id, data);
      showToast('Product updated!');
    } else {
      createProduct(data);
      showToast('Product added!');
    }
    closeModal();
    renderProducts();
  });

  cancelBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });
}

function openModal(editId) {
  const overlay = document.getElementById('productModalOverlay');
  const form = document.getElementById('productForm');
  const title = document.getElementById('modalTitle');

  form.reset();
  document.getElementById('productId').value = '';

  if (editId) {
    const p = getProductById(editId);
    if (!p) return;
    title.textContent = 'Edit Product';
    document.getElementById('productId').value = p.id;
    document.getElementById('productName').value = p.name;
    document.getElementById('productCategory').value = p.category;
    document.getElementById('productPrice').value = p.price;
    document.getElementById('productShortDesc').value = p.shortDesc;
    document.getElementById('productFullDesc').value = p.fullDesc;
    document.getElementById('productImage').value = p.image;
  } else {
    title.textContent = 'Add Product';
  }

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const overlay = document.getElementById('productModalOverlay');
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
}

function deleteProductConfirm(id) {
  if (!confirm('Delete this product? This cannot be undone.')) return;
  deleteProduct(id);
  showToast('Product deleted.');
  renderProducts();
}

function initReset() {
  document.getElementById('btnReset').addEventListener('click', () => {
    if (!confirm('Reset all products to default? This will remove any custom items.')) return;
    resetProducts();
    showToast('Products reset to default.');
    renderProducts();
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
