/* ═══════════════════════════════════════════
   RESILDA'S — main.js
═══════════════════════════════════════════ */

// ── Navbar Scroll ───────────────────────
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('show');
  }
});

function requireLogin() {
  const user = localStorage.getItem('resildas_user');
  if (!user) {
    showToast('🔒 Please login to use Wishlist');
    setTimeout(() => window.location.href = 'login.html', 1000);
    return false;
  }
  return true;
}

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  menuOverlay.classList.toggle('open');
});

// Close when overlay is clicked
menuOverlay.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
});

// Close when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('open');
  });
});
const menuClose = document.getElementById('menuClose');
if (menuClose) {
  menuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('open');
  });
}
// ── Search Toggle ───────────────────────
document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  document.getElementById('searchInput').focus();
});

document.getElementById('searchBtn').addEventListener('click', () => {
  const q = document.getElementById('searchInput').value.trim();
  if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
});

document.getElementById('searchInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
  }
});

// ── Cart Sidebar ────────────────────────
document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Back to Top ─────────────────────────
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Toast Notification ──────────────────
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Wishlist Button Toggle ──────────────
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const card = btn.closest('.product-card');
    const product = {
      id: card?.dataset.id || Date.now(),
      name: card?.querySelector('.product-name')?.textContent || '',
      price: card?.querySelector('.price')?.textContent?.replace('₹','').replace(/,/g,'') || 0,
      mrp: card?.querySelector('.mrp')?.textContent?.replace('₹','').replace(/,/g,'') || 0,
      discount: card?.querySelector('.discount')?.textContent?.replace('% off','') || 0,
      category: card?.querySelector('.product-category')?.textContent || ''
    };
    if (typeof toggleWishlistItem === 'function') {
      const added = await toggleWishlistItem(product);
      const icon = btn.querySelector('i');
      icon.style.color = added ? '#ef4444' : '';
      btn.classList.toggle('active', added);
    }
  });
});
// ── Contact Form ────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll reply soon.');
    contactForm.reset();
  });
}

// ── Render Cart ─────────────────────────
function renderCart() {
  const cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartItemCount = document.getElementById('cartItemCount');

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
        <a href="#categories" class="btn-primary" onclick="closeCart()">Start Shopping</a>
      </div>`;
    cartFooter.style.display = 'none';
    cartItemCount.textContent = '(0 items)';
    return;
  }

  let total = 0;
  let html = '';
  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    html += `
      <div class="cart-item">
        <div class="cart-item-img"><i class="fas fa-image" style="font-size:24px"></i></div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${idx})"><i class="fas fa-trash"></i></button>
      </div>`;
  });

  cartItems.innerHTML = html;
  cartFooter.style.display = 'flex';
  cartItemCount.textContent = `(${cart.length} item${cart.length > 1 ? 's' : ''})`;
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function changeQty(idx, change) {
  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  cart[idx].qty += change;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function removeFromCart(idx) {
  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  cart.splice(idx, 1);
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
  showToast('Item removed from cart');
}

// ── Add to Cart ─────────────────────────
function addToCart(btn) {
  const card = btn.closest('.product-card');
  const name = card.querySelector('.product-name').textContent;
  const priceText = card.querySelector('.price').textContent.replace('₹','').replace(',','');
  const price = parseInt(priceText);

  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  updateCartCount();
  showToast(`🛍️ "${name}" added to cart!`);
}

// ── Update Cart Count Badge ─────────────
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = total || 0;
}

// ── Init ────────────────────────────────
updateCartCount();

// ── Scroll Animations ───────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.category-card, .product-card, .feature-card, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
/* ═══════════════════════════════════════════
   RESILDA'S — fixes.js
   Add to js/ folder
   Add <script src="js/fixes.js"></script>
   before </body> in index.html AND products.html
═══════════════════════════════════════════ */

/* ── 1. Running Announcement Bar ─────────── */


/* ── 2. Hero Slider Fix — Force Autoplay ─── */
/* ── 2. Hero Slider Fix — Force Autoplay ─── */
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;

  function goTo(index) {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    current = ((index % slides.length) + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');
  }

  window._heroGoTo = goTo;

  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  if (prevBtn) prevBtn.onclick = () => { goTo(current - 1); resetTimer(); };
  if (nextBtn) nextBtn.onclick = () => { goTo(current + 1); resetTimer(); };

  dots.forEach((dot, i) => { dot.onclick = () => { goTo(i); resetTimer(); }; });

  let timer = setInterval(() => goTo(current + 1), 4000);
  function resetTimer() { clearInterval(timer); timer = setInterval(() => goTo(current + 1), 4000); }

  const slider = document.getElementById('heroSlider');
  if (slider) {
    let tx = 0;
    slider.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = tx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { diff > 0 ? goTo(current+1) : goTo(current-1); resetTimer(); }
    });
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', () => { timer = setInterval(() => goTo(current+1), 4000); });
  }

  slides.forEach((s, i) => s.classList.toggle('active', i === 0));
  if (dots[0]) dots[0].classList.add('active');
})();

/* ── 3. Navbar Mobile — Close on Link Click ── */
(function() {
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger  = document.getElementById('hamburger');
  if (!mobileMenu || !hamburger) return;

  // Close menu when any link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      // Animate hamburger back
      hamburger.classList.remove('open');
    });
  });

  // Toggle hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
  });

  // Close on outside tap
  document.addEventListener('click', e => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
})();

/* ── 4. Filter Sidebar — Close After Apply ── */
(function() {
  const sidebar     = document.getElementById('filtersSidebar');
  const applyBtn    = document.getElementById('applyFilters');
  const toggleBtn   = document.getElementById('filterToggleBtn');
  if (!sidebar || !applyBtn) return;

  // Add overlay for mobile
  let overlay = document.getElementById('filterOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'filterOverlay';
    overlay.className = 'filter-overlay';
    document.body.appendChild(overlay);
  }

  toggleBtn && toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });

  function closeFilter() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  }

  // Close on Apply
  applyBtn.addEventListener('click', () => {
    setTimeout(closeFilter, 300); // slight delay so filter applies first
  });

  // Close on overlay click
  overlay.addEventListener('click', closeFilter);

  // Close on Clear
  const clearBtn = document.getElementById('clearFilters');
  if (clearBtn) clearBtn.addEventListener('click', closeFilter);
})();

/* ── 5. Testimonials — Touch Swipe Mobile ── */
(function() {
  const grid = document.querySelector('.testimonials-grid');
  if (!grid || window.innerWidth > 768) return;

  let startX = 0;
  grid.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  grid.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      grid.scrollBy({ left: diff > 0 ? 300 : -300, behavior: 'smooth' });
    }
  });
})();
/* ── Testimonials Auto-Scroll (Mobile) ── */
(function() {
  const grid = document.querySelector('.testimonials-grid');
  if (!grid) return;

  let autoScroll;

  function startAuto() {
    autoScroll = setInterval(() => {
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      if (grid.scrollLeft >= maxScroll - 5) {
        // reached end — loop back to start
        grid.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        grid.scrollBy({ left: grid.clientWidth * 0.85, behavior: 'smooth' });
      }
    }, 3000); // moves every 3 seconds
  }

  function stopAuto() {
    clearInterval(autoScroll);
  }

  startAuto();

  // Pause on touch, resume after
  grid.addEventListener('touchstart', stopAuto, { passive: true });
  grid.addEventListener('touchend', () => {
    setTimeout(startAuto, 4000); // resume after 4s
  }, { passive: true });
})();
/* ── 6. Scroll Animations (Intersection Observer) ── */
(function() {
  const animateEls = document.querySelectorAll(
    '.category-card, .product-card, .feature-card, .testimonial-card, .section-header'
  );

  if (!animateEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animateEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
})();

/* ── 7. Navbar scroll effect ─────────────── */
(function() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      if (backToTop) backToTop.classList.add('show');
    } else {
      navbar.classList.remove('scrolled');
      if (backToTop) backToTop.classList.remove('show');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();

/* ── 8. Search Toggle ─────────────────────── */
(function() {
  const searchToggle = document.getElementById('searchToggle');
  const searchBar    = document.getElementById('searchBar');
  const searchBtn    = document.getElementById('searchBtn');
  const searchInput  = document.getElementById('searchInput');
  if (!searchToggle) return;

  searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open')) searchInput.focus();
  });

  searchBtn && searchBtn.addEventListener('click', () => {
    const q = searchInput.value.trim();
    if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
  });

  searchInput && searchInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
    }
  });
})();

/* ── 9. Cart Sidebar ─────────────────────── */
(function() {
  const cartToggle  = document.getElementById('cartToggle');
  const cartClose   = document.getElementById('cartClose');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  if (!cartToggle) return;

  function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (typeof renderCart === 'function') renderCart();
  }
  function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  cartToggle.addEventListener('click', openCart);
  cartClose && cartClose.addEventListener('click', closeCart);
  cartOverlay && cartOverlay.addEventListener('click', closeCart);
  window.openCart = openCart;
  window.closeCart = closeCart;
})();

/* ── Update cart count on load ──────────── */
(function() {
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
    const total = cart.reduce((s, i) => s + (i.qty || 0), 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = total || 0;
  }
  updateCartCount();
  window.updateCartCount = updateCartCount;
})();
/* ── Testimonial Dots ─────────────────── */
(function() {
  const grid = document.querySelector('.testimonials-grid');
  if (!grid) return;

  // Create dots container
  const dotsWrap = document.createElement('div');
  dotsWrap.style.cssText = 'display:flex;justify-content:center;gap:8px;margin-top:16px;';

  const cards = grid.querySelectorAll('.testimonial-card');
  const dots = [];

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.style.cssText = `
      width: ${i === 0 ? '24px' : '8px'};
      height: 8px;
      border-radius: 4px;
      background: ${i === 0 ? '#D4A017' : 'rgba(212,160,23,0.3)'};
      border: none;
      cursor: pointer;
      transition: all 0.3s;
      padding: 0;
    `;
    dot.addEventListener('click', () => {
      cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
    dots.push(dot);
    dotsWrap.appendChild(dot);
  });

  grid.parentNode.insertBefore(dotsWrap, grid.nextSibling);

  // Update active dot on scroll
  grid.addEventListener('scroll', () => {
    const scrollLeft = grid.scrollLeft;
    const cardWidth = cards[0].offsetWidth + 16;
    const active = Math.round(scrollLeft / cardWidth);
    dots.forEach((dot, i) => {
      dot.style.width = i === active ? '24px' : '8px';
      dot.style.background = i === active ? '#D4A017' : 'rgba(212,160,23,0.3)';
    });
  });
})();
// ── New Arrivals Countdown Timer ────────
(function() {
  const end = new Date();
  end.setHours(end.getHours() + 11);
  end.setMinutes(end.getMinutes() + 47);
  end.setSeconds(end.getSeconds() + 32);
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
  const diff = end - Date.now();
  if (diff <= 0) return;
  const h = document.getElementById('na-h');
  const m = document.getElementById('na-m');
  const s = document.getElementById('na-s');
  if (!h || !m || !s) return; // ← ADD THIS LINE
  h.textContent = pad(Math.floor(diff / 3600000));
  m.textContent = pad(Math.floor((diff % 3600000) / 60000));
  s.textContent = pad(Math.floor((diff % 60000) / 1000));
  }
  tick(); setInterval(tick, 1000);
})();
/* ── 10. Hero ↔ New Arrivals Sync ─────────── */
(function () {
  // ── Slide images mapped by index ──────────
  const slideImages = [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80',
    'YOUR_FOURTH_IMAGE_URL'   // ← same URL you used in slide 4
  ];

  const slides   = document.querySelectorAll('.hero-slide');
  const dots     = document.querySelectorAll('.dot');
  const cards    = document.querySelectorAll('#newArrivalsGrid .product-card[data-slide]');

  if (!slides.length || !cards.length) return;

  // ── 1. Replace placeholder with real img in each card ──
  cards.forEach((card, i) => {
    const wrap = card.querySelector('.product-img-wrap');
    if (!wrap || !slideImages[i]) return;

    // Remove placeholder, inject <img>
    const placeholder = wrap.querySelector('.product-img-placeholder');
    if (placeholder) placeholder.remove();

    const img = document.createElement('img');
    img.src = slideImages[i];
    img.alt = card.querySelector('.product-name')?.textContent || '';
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;position:absolute;inset:0;';
    wrap.style.position = 'relative';
    wrap.insertBefore(img, wrap.firstChild);
  });

  // ── 2. Active slide tracker (shared with fixes.js slider) ──
  function getActiveSlide() {
    let active = 0;
    slides.forEach((s, i) => { if (s.classList.contains('active')) active = i; });
    return active;
  }

  // ── 3. Scroll into new arrivals → update hero slide ──
  const newArrivalsSection = document.getElementById('new-arrivals');
  if (!newArrivalsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card  = entry.target;
      const index = parseInt(card.dataset.slide);
      if (isNaN(index)) return;

      // Trigger the global goTo if available, else do it manually
      if (typeof window._heroGoTo === 'function') {
        window._heroGoTo(index);
      }
    });
  }, {
    threshold: 0.6   // card must be 60% visible to trigger
  });

  cards.forEach(card => observer.observe(card));

  // ── 4. Expose goTo to window so observer above can call it ──
  // Patch the existing slider IIFE in fixes.js to expose _heroGoTo
  // We re-implement a lightweight version here as fallback:
  (function patchSlider() {
    let current = 0;

    function goTo(index) {
      slides[current]?.classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current]?.classList.add('active');
      dots[current]?.classList.add('active');
    }

    // Only take over if the existing slider hasn't exposed _heroGoTo
    if (!window._heroGoTo) {
      window._heroGoTo = goTo;

      // Re-wire arrow buttons and dots so they also update `current` here
      document.getElementById('sliderPrev')?.addEventListener('click', () => goTo(current - 1));
      document.getElementById('sliderNext')?.addEventListener('click', () => goTo(current + 1));
      dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

      // Autoplay
      let timer = setInterval(() => goTo(current + 1), 4500);
      document.getElementById('heroSlider')?.addEventListener('mouseenter', () => clearInterval(timer));
      document.getElementById('heroSlider')?.addEventListener('mouseleave', () => {
        timer = setInterval(() => goTo(current + 1), 4500);
      });
    }
  })();

})();
// ── Navbar: Show user name when logged in ──
(function() {
  const user = localStorage.getItem('resildas_user');
  const userIcon = document.querySelector('.nav-icons .icon-btn[href="login.html"]');
  if (user && userIcon) {
    const parsed = JSON.parse(user);
    const firstName = parsed.name?.split(' ')[0] || 'Account';
    userIcon.innerHTML = `<i class="fas fa-user"></i>`;
    userIcon.title = `Hi, ${firstName}`;
    userIcon.href = '#';
    userIcon.onclick = (e) => {
      e.preventDefault();
      if (confirm(`Hi ${firstName}! Do you want to logout?`)) {
        if (window._auth && window._fb) {
          window._fb.signOut(window._auth).then(() => {
            localStorage.removeItem('resildas_user');
            showToast('👋 Logged out successfully');
            setTimeout(() => window.location.href = 'index.html', 800);
          });
        }
      }
    };
    // Gold color to show logged in
    userIcon.style.color = 'var(--gold)';
  }
})();