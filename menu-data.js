/**
 * Sweet Crumbs - Menu Product Data with CRUD
 * Prices in INR. Data persisted in localStorage.
 */

const PRODUCTS_KEY = 'sweetcrumbs_products';

const DEFAULT_PRODUCTS = [
  { id: 'chocolate-ganache', name: 'Chocolate Ganache', category: 'cakes', price: 540, shortDesc: 'Rich dark chocolate with silky ganache', fullDesc: 'Our signature chocolate cake layers with decadent dark chocolate ganache. Made with premium cocoa and Belgian chocolate for an indulgent experience.', image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'vanilla-celebration', name: 'Vanilla Celebration', category: 'cakes', price: 3740, shortDesc: 'Light vanilla sponge with cream', fullDesc: 'A classic celebration cake with fluffy vanilla sponge, layered with fresh cream and vanilla bean frosting. Perfect for birthdays and special occasions.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'berry-tart', name: 'Berry Tart', category: 'tarts', price: 580, shortDesc: 'Seasonal berries on buttery shortcrust', fullDesc: 'Hand-picked seasonal berries on a buttery shortcrust base, finished with a light glaze. Refreshing and perfect for summer.', image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'lemon-tart', name: 'Lemon Tart', category: 'tarts', price: 500, shortDesc: 'Zesty lemon curd in crisp pastry', fullDesc: 'Tangy lemon curd in a crisp, buttery pastry shell. Topped with a dusting of powdered sugar for the perfect balance of sweet and tart.', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'apple-tart', name: 'Apple Tart', category: 'tarts', price: 540, shortDesc: 'Caramelized apples with cinnamon', fullDesc: 'Thinly sliced apples caramelized with cinnamon and butter on a flaky pastry base. A cozy, comforting classic.', image: 'https://images.unsplash.com/photo-1562007908-17c67e878c88?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'butter-croissant', name: 'Butter Croissant', category: 'croissants', price: 330, shortDesc: 'Flaky layers of golden perfection', fullDesc: 'Traditional French-style croissant with 48-hour lamination for maximum flakiness. Pure butter, no shortcuts.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'almond-croissant', name: 'Almond Croissant', category: 'croissants', price: 415, shortDesc: 'Croissant filled with almond cream', fullDesc: 'Our butter croissant filled with rich almond cream and topped with sliced almonds. Baked fresh every morning.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'pain-au-chocolat', name: 'Pain au Chocolat', category: 'croissants', price: 375, shortDesc: 'Chocolate-filled croissant', fullDesc: 'Two bars of premium dark chocolate wrapped in our signature flaky croissant dough. A chocolate lover\'s delight.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'pumpkin-spice-muffin', name: 'Pumpkin Spice Muffin', category: 'seasonal', price: 375, shortDesc: 'Warm spices and pumpkin', fullDesc: 'Seasonal pumpkin muffin with warm cinnamon, nutmeg, and ginger. Topped with a cream cheese swirl.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'holiday-stollen', name: 'Holiday Stollen', category: 'seasonal', price: 995, shortDesc: 'Traditional German fruit bread', fullDesc: 'Traditional German stollen with dried fruits, nuts, and marzipan. Dusted with powdered sugar. Available November through January.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'carrot-cake', name: 'Carrot Cake', category: 'cakes', price: 500, shortDesc: 'Moist carrot cake with cream cheese', fullDesc: 'Classic carrot cake with walnuts, raisins, and a generous layer of cream cheese frosting. Moist, spiced, and irresistible.', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=300&fit=crop&auto=format&q=80' },
  { id: 'tiramisu', name: 'Tiramisu', category: 'cakes', price: 665, shortDesc: 'Espresso-soaked ladyfingers', fullDesc: 'Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa. A true Italian classic.', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop&auto=format&q=80' },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'croissants', label: 'Croissants' },
  { id: 'tarts', label: 'Tarts' },
  { id: 'seasonal', label: 'Seasonal' },
];

/** Format price in INR */
function formatPrice(amount) {
  return '₹' + (amount || 0).toLocaleString('en-IN');
}

/** Get products from localStorage or defaults */
function getProducts() {
  try {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [...DEFAULT_PRODUCTS];
  } catch {
    return [...DEFAULT_PRODUCTS];
  }
}

/** Save products to localStorage */
function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

/** CREATE - Add new product */
function createProduct(product) {
  const products = getProducts();
  const id = (product.id || product.name.toLowerCase().replace(/\s+/g, '-')).replace(/[^a-z0-9-]/g, '');
  const newProduct = { ...product, id: id || 'item-' + Date.now() };
  if (products.some(p => p.id === newProduct.id)) newProduct.id = newProduct.id + '-' + Date.now();
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

/** READ - Get single product by id */
function getProductById(id) {
  return getProducts().find(p => p.id === id);
}

/** UPDATE - Update existing product */
function updateProduct(id, updates) {
  const products = getProducts();
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...updates, id };
  saveProducts(products);
  return products[idx];
}

/** DELETE - Remove product */
function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  return products;
}

/** Reset to default products */
function resetProducts() {
  saveProducts([...DEFAULT_PRODUCTS]);
  return getProducts();
}
