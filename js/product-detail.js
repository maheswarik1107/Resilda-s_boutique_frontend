/* ═══════════════════════════════════════════
   RESILDA'S — product-detail.js
═══════════════════════════════════════════ */
const products = [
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

const categoryLabels = {
  "unstitched-salwar": "Unstitched Salwar Set",
  "kurthi-set": "Kurthi Set",
  "organza-saree": "Organza Saree",
  "tussar-saree": "Tussar Saree",
  "soft-silk-saree": "Soft Silk Saree",
  "cotton-saree": "Cotton Saree",
  "lightweight-saree": "Light Weight Saree",
  "coord-sets": "Co-ord Sets"
};
const categorySpecs = {
  "unstitched-salwar": {
    showSize: false,
    title: "Fabric Details",
    highlights: [
      ["Fabric", "Premium Cotton Blend"],
      ["Work Type", "Printed / Embroidered"],
      ["Length", "Unstitched Material"],
      ["Occasion", "Daily / Festive Wear"],
      ["Package", "Top + Bottom + Dupatta"],
      ["Care", "Gentle Wash"]
    ],
    specs: [
      ["Fabric (Top)", "Premium Cotton Blend"],
      ["Fabric (Bottom)", "Matching Bottom Fabric"],
      ["Dupatta Fabric", "Soft Chiffon / Cotton Blend"],
      ["Work Type", "Printed / Embroidered"],
      ["Length", "Unstitched Material"],
      ["Occasion", "Daily Wear, Festive Wear"],
      ["Wash Care", "Gentle hand wash recommended"],
      ["Package Contents", "Top Fabric + Bottom Fabric + Dupatta"]
    ]
  },

  "kurthi-set": {
    showSize: true,
    title: "Kurthi Set Details",
    highlights: [
      ["Fabric", "Silk Blend"],
      ["Neck Type", "V-Neck"],
      ["Sleeve Type", "3/4 Sleeve"],
      ["Length", "Knee Length"],
      ["Fit", "Regular Fit"],
      ["Occasion", "Daily / Festive Wear"]
    ],
    specs: [
      ["Fabric", "Silk Blend"],
      ["Neck Type", "V-Neck"],
      ["Sleeve Type", "3/4 Sleeve"],
      ["Length", "Knee Length"],
      ["Fit", "Regular Fit"],
      ["Pattern", "Printed / Embroidered"],
      ["Occasion", "Daily Wear, Festive Wear"],
      ["Wash Care", "Gentle hand wash recommended"]
    ]
  },

  "organza-saree": {
    showSize: false,
    title: "Saree Details",
    highlights: [
      ["Saree Fabric", "Organza"],
      ["Blouse", "Included"],
      ["Saree Length", "5.5 meters"],
      ["Blouse Length", "0.8 meters"],
      ["Work Type", "Embroidered / Printed"],
      ["Occasion", "Party / Festive Wear"]
    ],
    specs: [
      ["Saree Fabric", "Organza"],
      ["Blouse Piece Included", "Yes"],
      ["Saree Length", "5.5 meters"],
      ["Blouse Length", "0.8 meters"],
      ["Border Type", "Designer Border"],
      ["Work Type", "Embroidered / Printed"],
      ["Occasion", "Party Wear, Festive Wear"],
      ["Care Instructions", "Dry clean recommended"]
    ]
  },

  "tussar-saree": {
    showSize: false,
    title: "Saree Details",
    highlights: [
      ["Saree Fabric", "Tussar Silk"],
      ["Weave Type", "Traditional Weave"],
      ["Blouse", "Included"],
      ["Length", "5.5 meters"],
      ["Border", "Zari / Printed Border"],
      ["Care", "Dry Clean"]
    ],
    specs: [
      ["Saree Fabric", "Tussar Silk"],
      ["Weave Type", "Traditional Weave"],
      ["Blouse Piece", "Included"],
      ["Length", "5.5 meters"],
      ["Border", "Zari / Printed Border"],
      ["Occasion", "Festive Wear, Traditional Wear"],
      ["Care", "Dry clean recommended"]
    ]
  },

  "soft-silk-saree": {
    showSize: false,
    title: "Saree Details",
    highlights: [
      ["Silk Type", "Soft Silk"],
      ["Saree Length", "5.5 meters"],
      ["Blouse", "Included"],
      ["Zari Work", "Yes"],
      ["Occasion", "Wedding / Festive"],
      ["Care", "Dry Clean"]
    ],
    specs: [
      ["Silk Type", "Soft Silk"],
      ["Saree Length", "5.5 meters"],
      ["Blouse Piece", "Included"],
      ["Zari Work", "Traditional Zari Work"],
      ["Occasion", "Wedding Wear, Festive Wear"],
      ["Care", "Dry clean recommended"]
    ]
  },

  "cotton-saree": {
    showSize: false,
    title: "Saree Details",
    highlights: [
      ["Fabric", "Cotton"],
      ["Saree Length", "5.5 meters"],
      ["Blouse", "Included / As per product"],
      ["Weave Pattern", "Handloom / Printed"],
      ["Occasion", "Daily Wear"],
      ["Care", "Gentle Wash"]
    ],
    specs: [
      ["Fabric", "Cotton"],
      ["Saree Length", "5.5 meters"],
      ["Blouse Piece", "Included / As per product"],
      ["Weave Pattern", "Handloom / Printed"],
      ["Occasion", "Daily Wear, Office Wear"],
      ["Care", "Gentle hand wash recommended"]
    ]
  },

  "lightweight-saree": {
    showSize: false,
    title: "Party Wear Saree Details",
    highlights: [
      ["Fabric", "Chiffon / Georgette"],
      ["Embellishment", "Sequins / Stone Work"],
      ["Blouse", "Included"],
      ["Saree Length", "5.5 meters"],
      ["Occasion", "Party Wear"],
      ["Care", "Dry Clean"]
    ],
    specs: [
      ["Fabric", "Chiffon / Georgette"],
      ["Embellishment", "Sequins / Stone Work"],
      ["Blouse Piece", "Included"],
      ["Saree Length", "5.5 meters"],
      ["Occasion", "Party Wear, Reception Wear"],
      ["Care", "Dry clean recommended"]
    ]
  },

  "coord-sets": {
    showSize: true,
    title: "Co-ord Set Details",
    highlights: [
      ["Fabric", "Premium Blend"],
      ["Top Length", "Regular Length"],
      ["Bottom Length", "Ankle Length"],
      ["Fit Type", "Relaxed Fit"],
      ["Sleeve Type", "Short / 3/4 Sleeve"],
      ["Occasion", "Casual / Party Wear"]
    ],
    specs: [
      ["Fabric", "Premium Blend"],
      ["Top Length", "Regular Length"],
      ["Bottom Length", "Ankle Length"],
      ["Fit Type", "Relaxed Fit"],
      ["Sleeve Type", "Short / 3/4 Sleeve"],
      ["Occasion", "Casual Wear, Party Wear"],
      ["Care", "Gentle hand wash recommended"]
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id")) || 5;
const product = products.find(p => p.id === productId) || products[1];

function loadProductBasicDetails() {
  const categoryName = categoryLabels[product.category];

  document.getElementById("pdCategory").textContent = categoryName;
  document.getElementById("pdTitle").textContent = product.name;
  document.getElementById("pdBreadcrumbName").textContent = product.name;

  const breadcrumbCategory = document.querySelector(".pd-breadcrumb a:nth-of-type(3)");
  breadcrumbCategory.textContent = categoryName;
  breadcrumbCategory.href = `products.html?category=${product.category}`;

  document.getElementById("pdPrice").textContent = `₹${product.price.toLocaleString("en-IN")}`;
  document.getElementById("pdMrp").textContent = `₹${product.mrp.toLocaleString("en-IN")}`;
  document.getElementById("pdDiscount").textContent = `${product.discount}% off`;
}
function loadCategoryDetails() {
  const details = categorySpecs[product.category];

  // Size section show/hide
  const sizeGroup = document.querySelector(".pd-option-group");
  if (details.showSize) {
    sizeGroup.style.display = "block";
    selectedSize = "M";
  } else {
    sizeGroup.style.display = "none";
    selectedSize = "Free Size";
  }

  // Highlights
  const highlightsGrid = document.querySelector(".highlights-grid");
  highlightsGrid.innerHTML = details.highlights.map(item => `
    <div class="highlight-item">
      <i class="fas fa-check"></i>
      <div>
        <strong>${item[0]}</strong>
        <span>${item[1]}</span>
      </div>
    </div>
  `).join("");

  // Specs title
  document.querySelector(".pd-specs h3").textContent = details.title;

  // Specs table
  const specsTable = document.querySelector(".specs-table");
  specsTable.innerHTML = details.specs.map(item => `
    <tr>
      <td>${item[0]}</td>
      <td>${item[1]}</td>
    </tr>
  `).join("");
}
// ── 5 Product Images (placeholders — replace with real) ──
const productImages = [
  { type:'placeholder', label:'Front View' },
  { type:'placeholder', label:'Back View' },
  { type:'placeholder', label:'Close Up' },
  { type:'placeholder', label:'Model Wearing' },
  { type:'placeholder', label:'Fabric Detail' },
];

let currentImg = 0;

// ── Build Image Gallery ──────────────────
function buildGallery() {
  const mainWrap = document.getElementById('pdMainImg');
  const thumbsWrap = document.getElementById('pdThumbnails');
  const dotsWrap = document.getElementById('pdImgDots');

  // Main slides
  productImages.forEach((img, i) => {
    const slide = document.createElement('div');
    slide.className = `slide ${i === 0 ? 'active' : ''}`;
    slide.innerHTML = `
      <div class="img-placeholder">
        <i class="fas fa-image"></i>
        <span>${img.label}</span>
      </div>`;
    mainWrap.appendChild(slide);

    // Dot
    const dot = document.createElement('button');
    dot.className = `pd-img-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToImg(i));
    dotsWrap.appendChild(dot);

    // Thumb
    const thumb = document.createElement('div');
    thumb.className = `pd-thumb ${i === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<div class="pd-thumb-placeholder"><i class="fas fa-image"></i></div>`;
    thumb.addEventListener('click', () => goToImg(i));
    thumbsWrap.appendChild(thumb);
  });
}

function goToImg(index) {
  const slides = document.querySelectorAll('.pd-main-img .slide');
  const dots   = document.querySelectorAll('.pd-img-dot');
  const thumbs = document.querySelectorAll('.pd-thumb');

  slides[currentImg].classList.remove('active');
  dots[currentImg].classList.remove('active');
  thumbs[currentImg].classList.remove('active');

  currentImg = (index + productImages.length) % productImages.length;

  slides[currentImg].classList.add('active');
  dots[currentImg].classList.add('active');
  thumbs[currentImg].classList.add('active');
}

document.getElementById('imgPrev').addEventListener('click', () => goToImg(currentImg - 1));
document.getElementById('imgNext').addEventListener('click', () => goToImg(currentImg + 1));

// Touch swipe on main image
let touchStartX = 0;
document.getElementById('pdMainImg').addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
document.getElementById('pdMainImg').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) diff > 0 ? goToImg(currentImg + 1) : goToImg(currentImg - 1);
});

// ── Size Selector ────────────────────────
let selectedSize = 'M';
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('out-of-stock')) return;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
  });
});

// ── Quantity Selector ────────────────────
let qty = 1;
document.getElementById('qtyMinus').addEventListener('click', () => {
  if (qty > 1) { qty--; document.getElementById('qtyVal').textContent = qty; }
});
document.getElementById('qtyPlus').addEventListener('click', () => {
  if (qty < 10) { qty++; document.getElementById('qtyVal').textContent = qty; }
});

// ── Add to Cart ──────────────────────────
document.getElementById('pdAddCart').addEventListener('click', () => {
  if (!selectedSize) { showToast('⚠️ Please select a size'); return; }
  const name  = document.getElementById('pdTitle').textContent;
  const price = product.price;
  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const key = `${name}-${selectedSize}`;
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty += qty;
  else cart.push({ key, name: `${name} (${selectedSize})`, price, qty });
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  updateCartCount();
  showToast(`🛍️ Added to cart — Size ${selectedSize}`);
});

// ── Buy Now ──────────────────────────────
document.getElementById('pdBuyNow').addEventListener('click', () => {
  if (!selectedSize) { showToast('⚠️ Please select a size'); return; }
  window.location.href = 'checkout.html';
});

// ── Wishlist ─────────────────────────────
document.getElementById('pdWishlist').addEventListener('click', function() {
  if (!requireLogin()) return;
  this.classList.toggle('active');
  const icon = this.querySelector('i');
  if (this.classList.contains('active')) {
    icon.className = 'fas fa-heart';
    showToast('❤️ Added to Wishlist!');
  } else {
    icon.className = 'far fa-heart';
    showToast('Removed from Wishlist');
  }
});

// ── Tabs ─────────────────────────────────
document.querySelectorAll('.pd-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.pd-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.pd-tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
  });
});

// ── Size Guide Modal ─────────────────────
document.querySelector('.size-guide-btn').addEventListener('click', () => {
  document.getElementById('sizeGuideModal').classList.add('open');
  document.getElementById('sizeModalOverlay').classList.add('open');
});
document.getElementById('sizeModalClose').addEventListener('click', () => {
  document.getElementById('sizeGuideModal').classList.remove('open');
  document.getElementById('sizeModalOverlay').classList.remove('open');
});
document.getElementById('sizeModalOverlay').addEventListener('click', () => {
  document.getElementById('sizeGuideModal').classList.remove('open');
  document.getElementById('sizeModalOverlay').classList.remove('open');
});

// ── Init ─────────────────────────────────
loadProductBasicDetails();
loadCategoryDetails();
buildGallery();

// ── Link products.js quick view to this page ──
// In products.js, change the quickview button to go to product page:
// onclick="window.location.href='product-detail.html?id=' + p.id"