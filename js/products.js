/* ═══════════════════════════════════════════
   RESILDA'S — products.js
═══════════════════════════════════════════ */

// ── All Products Data ───────────────────
const allProducts = [
  // Unstitched Salwar Set
  { id:1,  name:"Floral Print Salwar Set",     category:"unstitched-salwar", price:1299, mrp:1800, discount:28, rating:4.5, reviews:42,  badge:"bestseller", desc:"Beautiful floral printed unstitched salwar set in premium cotton fabric." },
  { id:2,  name:"Embroidered Salwar Set",       category:"unstitched-salwar", price:1599, mrp:2200, discount:27, rating:4.0, reviews:28,  badge:"new",        desc:"Elegant embroidered salwar set perfect for festive occasions." },
  { id:3,  name:"Block Print Salwar Set",       category:"unstitched-salwar", price:999,  mrp:1400, discount:29, rating:4.5, reviews:65,  badge:"sale",       desc:"Traditional block print salwar set in vibrant colors." },
  { id:4,  name:"Chanderi Salwar Set",          category:"unstitched-salwar", price:1799, mrp:2500, discount:28, rating:5.0, reviews:19,  badge:"bestseller", desc:"Luxurious Chanderi fabric salwar set with golden border." },
  // Kurthi Set
  { id:5,  name:"Floral Printed Kurthi",        category:"kurthi-set",        price:1299, mrp:1800, discount:27, rating:5.0, reviews:89,  badge:"new",        desc:"Trendy floral kurthi set with matching palazzo and dupatta." },
  { id:6,  name:"Anarkali Kurthi Set",          category:"kurthi-set",        price:1899, mrp:2600, discount:27, rating:4.5, reviews:54,  badge:"bestseller", desc:"Floor-length Anarkali kurthi with embroidered details." },
  { id:7,  name:"Straight Cut Kurthi",          category:"kurthi-set",        price:999,  mrp:1400, discount:28, rating:4.0, reviews:33,  badge:"sale",       desc:"Elegant straight cut kurthi perfect for office and casual wear." },
  { id:8,  name:"Patiala Kurthi Set",           category:"kurthi-set",        price:1499, mrp:2000, discount:25, rating:4.5, reviews:47,  badge:"",           desc:"Comfortable Patiala kurthi set with beautiful printed pattern." },
  // Organza Saree
  { id:9,  name:"Embroidered Organza Saree",    category:"organza-saree",     price:3199, mrp:4500, discount:29, rating:5.0, reviews:201, badge:"bestseller", desc:"Stunning embroidered organza saree for weddings and parties." },
  { id:10, name:"Printed Organza Saree",        category:"organza-saree",     price:2499, mrp:3500, discount:28, rating:4.5, reviews:87,  badge:"new",        desc:"Graceful printed organza saree with golden border." },
  { id:11, name:"Plain Organza Saree",          category:"organza-saree",     price:1999, mrp:2800, discount:28, rating:4.0, reviews:56,  badge:"",           desc:"Classic plain organza saree — timeless and elegant." },
  { id:12, name:"Designer Organza Saree",       category:"organza-saree",     price:3999, mrp:5500, discount:27, rating:5.0, reviews:34,  badge:"sale",       desc:"Designer organza saree with intricate hand embroidery." },
  // Tussar Saree
  { id:13, name:"Pure Tussar Silk Saree",       category:"tussar-saree",      price:2799, mrp:3800, discount:26, rating:4.5, reviews:73,  badge:"bestseller", desc:"Pure Tussar silk saree with natural texture and golden zari." },
  { id:14, name:"Printed Tussar Saree",         category:"tussar-saree",      price:1999, mrp:2800, discount:28, rating:4.0, reviews:48,  badge:"new",        desc:"Beautiful printed Tussar saree in earthy tones." },
  { id:15, name:"Embroidered Tussar Saree",     category:"tussar-saree",      price:2499, mrp:3400, discount:26, rating:4.5, reviews:39,  badge:"",           desc:"Handcrafted embroidered Tussar saree — a true work of art." },
  { id:16, name:"Kalamkari Tussar Saree",       category:"tussar-saree",      price:3199, mrp:4200, discount:24, rating:5.0, reviews:22,  badge:"sale",       desc:"Exquisite Kalamkari painted Tussar saree." },
  // Soft Silk Saree
  { id:17, name:"Kanjivaram Soft Silk",         category:"soft-silk-saree",   price:2499, mrp:3500, discount:28, rating:4.5, reviews:124, badge:"bestseller", desc:"Classic Kanjivaram soft silk saree with zari border." },
  { id:18, name:"Mysore Soft Silk",             category:"soft-silk-saree",   price:1999, mrp:2800, discount:28, rating:4.0, reviews:91,  badge:"new",        desc:"Lightweight Mysore soft silk saree for all occasions." },
  { id:19, name:"Banarasi Soft Silk",           category:"soft-silk-saree",   price:3499, mrp:4800, discount:27, rating:5.0, reviews:67,  badge:"",           desc:"Rich Banarasi soft silk saree with gold and silver brocade." },
  { id:20, name:"Pattu Soft Silk Saree",        category:"soft-silk-saree",   price:2999, mrp:4200, discount:28, rating:4.5, reviews:43,  badge:"sale",       desc:"Traditional Pattu soft silk saree with temple border design." },
  // Cotton Saree
  { id:21, name:"Handloom Cotton Saree",        category:"cotton-saree",      price:899,  mrp:1300, discount:30, rating:4.5, reviews:156, badge:"bestseller", desc:"Comfortable handloom cotton saree perfect for daily wear." },
  { id:22, name:"Printed Cotton Saree",         category:"cotton-saree",      price:699,  mrp:1000, discount:30, rating:4.0, reviews:112, badge:"new",        desc:"Vibrant printed cotton saree — cool and breathable." },
  { id:23, name:"Chettinad Cotton Saree",       category:"cotton-saree",      price:1199, mrp:1700, discount:29, rating:5.0, reviews:78,  badge:"",           desc:"Traditional Chettinad cotton saree with bold checks and stripes." },
  { id:24, name:"Kalamkari Cotton Saree",       category:"cotton-saree",      price:1099, mrp:1500, discount:27, rating:4.5, reviews:55,  badge:"sale",       desc:"Artistic Kalamkari cotton saree with hand-painted motifs." },
  // Light Weight Saree
  { id:25, name:"Chiffon Light Saree",          category:"lightweight-saree", price:999,  mrp:1400, discount:28, rating:4.0, reviews:88,  badge:"bestseller", desc:"Flowy chiffon saree — light as air, perfect for summer." },
  { id:26, name:"Georgette Light Saree",        category:"lightweight-saree", price:1299, mrp:1800, discount:27, rating:4.5, reviews:64,  badge:"new",        desc:"Elegant georgette saree with printed border." },
  { id:27, name:"Crepe Light Saree",            category:"lightweight-saree", price:1099, mrp:1500, discount:26, rating:4.0, reviews:41,  badge:"",           desc:"Smooth crepe saree with subtle shine and comfort." },
  { id:28, name:"Net Embroidered Saree",        category:"lightweight-saree", price:1799, mrp:2500, discount:28, rating:5.0, reviews:29,  badge:"sale",       desc:"Beautiful net saree with intricate embroidery work." },
  // Co-ord Sets
  { id:29, name:"Pastel Co-ord Set",            category:"coord-sets",        price:1799, mrp:2500, discount:28, rating:4.0, reviews:67,  badge:"sale",       desc:"Trendy pastel co-ord set perfect for casual outings." },
  { id:30, name:"Floral Co-ord Set",            category:"coord-sets",        price:1599, mrp:2200, discount:27, rating:4.5, reviews:53,  badge:"new",        desc:"Vibrant floral co-ord set — fun and fashionable." },
  { id:31, name:"Printed Co-ord Set",           category:"coord-sets",        price:1399, mrp:1900, discount:26, rating:4.0, reviews:38,  badge:"bestseller", desc:"Elegant printed co-ord set for everyday chic styling." },
  { id:32, name:"Embroidered Co-ord Set",       category:"coord-sets",        price:2199, mrp:3000, discount:26, rating:5.0, reviews:21,  badge:"",           desc:"Luxurious embroidered co-ord set for special occasions." },
];

// ── State ────────────────────────────────
let filtered = [...allProducts];
let currentCategory = 'all';
let currentSort = 'default';
let maxPrice = 10000;
let isGridView = true;
let currentPage = 1;
const productsPerPage = 9;

function requireLogin() {
  const user = localStorage.getItem('resildas_user');
  if (!user) {
    showToast('🔒 Please login to use Wishlist');
    setTimeout(() => window.location.href = 'login.html', 1000);
    return false;
  }
  return true;
}

// ── Render Products ──────────────────────
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  const count = document.getElementById('resultsCount');

  count.textContent = products.length;

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'flex';
    noResults.style.flexDirection = 'column';
    noResults.style.alignItems = 'center';
    return;
  }
  noResults.style.display = 'none';
  const start = (currentPage - 1) * productsPerPage;
  const end = start + productsPerPage;
  const paginatedProducts = products.slice(start, end);
  grid.innerHTML = paginatedProducts.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <div class="product-img-placeholder">
          <i class="fas fa-image"></i>
          <span>Add Image</span>
        </div>
        ${p.badge ? `<div class="product-badges"><span class="badge-${p.badge === 'bestseller' ? 'bestseller' : p.badge === 'new' ? 'new' : 'sale'}">${p.badge === 'bestseller' ? 'Best Seller' : p.badge === 'new' ? 'New' : 'Sale'}</span></div>` : ''}
        <div class="product-actions">
          <button class="action-btn wishlist-btn" onclick="toggleWishlist(${p.id}, this)" title="Wishlist">
            <i class="fas fa-heart"></i>
          </button>
          <button class="action-btn" onclick="window.location.href='product-detail.html?id=${p.id}'" title="Quick View">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${getCategoryLabel(p.category)}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">
          <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="mrp">₹${p.mrp.toLocaleString('en-IN')}</span>
          <span class="discount">${p.discount}% off</span>
        </div>
        <button class="btn-add-cart" onclick="addToCartById(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
  renderPagination(products.length);
}
function renderPagination(totalProducts) {
  const pagination = document.getElementById("pagination");
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  pagination.innerHTML = "";

  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `
      <button class="page-btn ${i === currentPage ? "active" : ""}" onclick="goToPage(${i})">
        ${i}
      </button>
    `;
  }

  if (currentPage < totalPages) {
    pagination.innerHTML += `
      <button class="page-btn" onclick="goToPage(${currentPage + 1})">
        <i class="fas fa-chevron-right"></i>
      </button>
    `;
  }
}

function goToPage(page) {
  currentPage = page;
  renderProducts(filtered);

  document.querySelector('.products-topbar').scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function getCategoryLabel(cat) {
  const map = {
    'unstitched-salwar': 'Unstitched Salwar Set',
    'kurthi-set': 'Kurthi Set',
    'organza-saree': 'Organza Saree',
    'tussar-saree': 'Tussar Saree',
    'soft-silk-saree': 'Soft Silk Saree',
    'cotton-saree': 'Cotton Saree',
    'lightweight-saree': 'Light Weight Saree',
    'coord-sets': 'Co-ord Sets'
  };
  return map[cat] || cat;
}

function getStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fas fa-star"></i>';
    else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// ── Filter & Sort ────────────────────────
function applyFilters() {
  filtered = allProducts.filter(p => {
    const catMatch = currentCategory === 'all' || (currentCategory === 'new-arrival' ? p.badge === 'new': p.category === currentCategory);
    const priceMatch = p.price <= maxPrice;
    return catMatch && priceMatch;
  });
  

  if (currentSort === 'price-low')  filtered.sort((a,b) => a.price - b.price);
  if (currentSort === 'price-high') filtered.sort((a,b) => b.price - a.price);
  if (currentSort === 'popular')    filtered.sort((a,b) => b.reviews - a.reviews);
  if (currentSort === 'newest')     filtered.sort((a,b) => b.id - a.id);
  currentPage = 1;
  renderProducts(filtered);
}

function resetFilters() {
  currentCategory = 'all';
  currentSort = 'default';
  maxPrice = 10000;
  document.getElementById('priceSlider').value = 10000;
  document.getElementById('maxPrice').value = 10000;
  document.getElementById('priceValue').textContent = '₹10,000';
  document.querySelectorAll('input[name="category"]')[0].checked = true;
  document.querySelectorAll('input[name="sort"]')[0].checked = true;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.tab-btn[data-cat="all"]').classList.add('active');
  applyFilters();
}

// ── Category Tabs ────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;

    // sync sidebar radio
    const radio = document.querySelector(`input[name="category"][value="${currentCategory}"]`);
    if (radio) radio.checked = true;

    // update page title
    const label = btn.textContent === 'All' ? 'All Products' : btn.textContent;
    document.getElementById('pageTitle').textContent = label;
    document.getElementById('breadcrumbCurrent').textContent = label;

    applyFilters();
  });
});

// ── Sidebar Filter Listeners ─────────────
document.querySelectorAll('input[name="category"]').forEach(r => {
  r.addEventListener('change', () => {
    currentCategory = r.value;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tab = document.querySelector(`.tab-btn[data-cat="${currentCategory}"]`);
    if (tab) tab.classList.add('active');
    applyFilters();
  });
});

document.querySelectorAll('input[name="sort"]').forEach(r => {
  r.addEventListener('change', () => { currentSort = r.value; applyFilters(); });
});

document.getElementById('priceSlider').addEventListener('input', function() {
  maxPrice = parseInt(this.value);
  document.getElementById('priceValue').textContent = `₹${maxPrice.toLocaleString('en-IN')}`;
  document.getElementById('maxPrice').value = maxPrice;
  applyFilters();
});

document.getElementById('maxPrice').addEventListener('input', function() {
  maxPrice = parseInt(this.value) || 10000;
  document.getElementById('priceSlider').value = maxPrice;
  document.getElementById('priceValue').textContent = `₹${maxPrice.toLocaleString('en-IN')}`;
  applyFilters();
});

document.getElementById('clearFilters').addEventListener('click', resetFilters);
document.getElementById('applyFilters').addEventListener('click', applyFilters);

// ── View Toggle ──────────────────────────
document.getElementById('gridView').addEventListener('click', () => {
  isGridView = true;
  document.getElementById('productsGrid').classList.remove('list-view');
  document.getElementById('gridView').classList.add('active');
  document.getElementById('listView').classList.remove('active');
});
document.getElementById('listView').addEventListener('click', () => {
  isGridView = false;
  document.getElementById('productsGrid').classList.add('list-view');
  document.getElementById('listView').classList.add('active');
  document.getElementById('gridView').classList.remove('active');
});

// ── Mobile Filter Sidebar ────────────────
(function () {
  const sidebar   = document.getElementById('filtersSidebar');
  const toggleBtn = document.getElementById('filterToggleBtn');
  const applyBtn  = document.getElementById('applyFilters');
  const clearBtn  = document.getElementById('clearFilters');

  // Create dark overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:998;';
  document.body.appendChild(overlay);

  function openFilter()  { sidebar.classList.add('open');    overlay.style.display='block'; document.body.style.overflow='hidden'; }
  function closeFilter() { sidebar.classList.remove('open'); overlay.style.display='none';  document.body.style.overflow=''; }

  toggleBtn.addEventListener('click', openFilter);
  overlay.addEventListener('click', closeFilter);
  applyBtn.addEventListener('click', () => { applyFilters(); closeFilter(); });
  clearBtn.addEventListener('click', () => { resetFilters(); closeFilter(); });
})();
// ── Cart Functions ───────────────────────
function addToCartById(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  updateCartCount();
  showToast(`🛍️ "${product.name}" added to cart!`);
}

function toggleWishlist(id, btn) {
  if (!requireLogin()) return;
  btn.classList.toggle('active');
  const icon = btn.querySelector('i');
  if (btn.classList.contains('active')) {
    icon.style.color = '#ef4444';
    showToast('❤️ Added to Wishlist!');
  } else {
    icon.style.color = '';
    showToast('Removed from Wishlist');
  }
}

// ── Quick View Modal ─────────────────────
function openQuickView(id) {
  const p = allProducts.find(p => p.id === id);
  if (!p) return;
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img"><i class="fas fa-image"></i></div>
    <div class="modal-info">
      <p class="product-category">${getCategoryLabel(p.category)}</p>
      <h2>${p.name}</h2>
      <div class="product-price">
        <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="mrp">₹${p.mrp.toLocaleString('en-IN')}</span>
        <span class="discount">${p.discount}% off</span>
      </div>
      <div class="product-rating">${getStars(p.rating)} <span style="color:#888;font-size:13px">(${p.reviews} reviews)</span></div>
      <p class="desc">${p.desc}</p>
      <button class="btn-primary" onclick="addToCartById(${p.id}); closeModal()">
        <i class="fas fa-shopping-bag"></i> Add to Cart
      </button>
      <a href="https://wa.me/91XXXXXXXXXX?text=Hi! I'm interested in ${encodeURIComponent(p.name)}" class="whatsapp-btn" target="_blank">
        <i class="fab fa-whatsapp"></i> Ask on WhatsApp
      </a>
    </div>
  `;
  document.getElementById('quickViewModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('quickViewModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', closeModal);

// ── URL Params (category from homepage) ──
function checkURLParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  const search = params.get('search');

  if (cat) {
    currentCategory = cat;
    const tab = document.querySelector(`.tab-btn[data-cat="${cat}"]`);
    if (tab) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('pageTitle').textContent = tab.textContent;
      document.getElementById('breadcrumbCurrent').textContent = tab.textContent;
    }
    const radio = document.querySelector(`input[name="category"][value="${cat}"]`);
    if (radio) radio.checked = true;
  }

  if (search) {
    document.getElementById('pageTitle').textContent = `Search: "${search}"`;
    document.getElementById('breadcrumbCurrent').textContent = `Search results`;
    filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      getCategoryLabel(p.category).toLowerCase().includes(search.toLowerCase())
    );
    renderProducts(filtered);
    return;
  }

  applyFilters();
}

// ── Init ─────────────────────────────────
checkURLParams();
/* ═══════════════════════════════════════════
   ADD AT BOTTOM OF js/products.js
   Mobile Filter Dropdowns Logic
═══════════════════════════════════════════ */

/* ── Toggle dropdown open/close ─────────── */
function toggleMfDrop(id) {
  const all = document.querySelectorAll('.mf-dropdown');
  all.forEach(d => {
    if (d.id !== id) d.classList.remove('open');
  });

  const drop = document.getElementById(id);
  drop.classList.toggle('open');

  // On mobile: position dropdown below its button
  if (window.innerWidth <= 768 && drop.classList.contains('open')) {
    const btn = drop.querySelector('.mf-btn');
    const rect = btn.getBoundingClientRect();
    const panel = drop.querySelector('.mf-options');
    panel.style.top = (rect.bottom + 8) + 'px';
  }
}

/* ── Set filter value from dropdown ─────── */
function setMfFilter(type, value, label, labelId, dropId, el) {
  // Update label
  document.getElementById(labelId).textContent = label;

  // Mark active option
  el.closest('.mf-options').querySelectorAll('.mf-option')
    .forEach(o => o.classList.remove('active'));
  el.classList.add('active');

  // Close dropdown
  document.getElementById(dropId).classList.remove('open');

  // Apply filter
  if (type === 'category') {
    currentCategory = value;
    // Sync desktop sidebar radio
    const radio = document.querySelector(`input[name="category"][value="${value}"]`);
    if (radio) radio.checked = true;
    // Sync tab buttons
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tab = document.querySelector(`.tab-btn[data-cat="${value}"]`);
    if (tab) tab.classList.add('active');
  }
  if (type === 'sort') {
    currentSort = value;
    const radio = document.querySelector(`input[name="sort"][value="${value}"]`);
    if (radio) radio.checked = true;
  }
  if (type === 'collection') {
    // Filter by badge
    if (value === 'all') {
      filtered = [...allProducts];
    } else {
      filtered = allProducts.filter(p => p.badge === value);
    }
    renderProducts(filtered);
    return;
  }

  applyFilters();
}

/* ── Close dropdowns when clicking outside ── */
document.addEventListener('click', function(e) {
  if (!e.target.closest('.mf-dropdown')) {
    document.querySelectorAll('.mf-dropdown').forEach(d => d.classList.remove('open'));
  }
});

/* ── Product Card → Detail Page ─────────── */
function attachCardClicks() {
  document.querySelectorAll('.product-card').forEach(card => {
    if (card.dataset.clickAttached) return;
    card.dataset.clickAttached = 'true';
    card.style.cursor = 'pointer';
    card.addEventListener('click', function(e) {
      if (
        e.target.closest('.action-btn') ||
        e.target.closest('.btn-add-cart') ||
        e.target.closest('.wishlist-btn') ||
        e.target.closest('.pagination') ||
        e.target.closest('.page-btn')
      ) return;
      const id = this.dataset.id;
      if (id) window.location.href = `product-detail.html?id=${id}`;
    });
  });
}

// Attach on load + after every filter
setTimeout(attachCardClicks, 400);
const _grid = document.getElementById('productsGrid');
if (_grid) {
  new MutationObserver(attachCardClicks).observe(_grid, { childList: true });
}