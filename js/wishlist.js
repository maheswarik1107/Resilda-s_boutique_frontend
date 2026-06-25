/* ═══════════════════════════════════════════
   RESILDA'S — wishlist.js
   Handles wishlist page + wishlist toggle on all pages
═══════════════════════════════════════════ */

/* ── Wait for Firebase ── */
function waitForFirebase(cb) {
  if (window._auth && window._fb && window._db) { cb(); return; }
  const t = setInterval(() => {
    if (window._auth && window._fb && window._db) { clearInterval(t); cb(); }
  }, 100);
}

/* ── Get current user ── */
function getCurrentUser() {
  const u = localStorage.getItem('resildas_user');
  return u ? JSON.parse(u) : null;
}

/* ════════════════════════════════════════
   WISHLIST PAGE LOGIC
════════════════════════════════════════ */
const wishlistGrid    = document.getElementById('wishlistGrid');
const wishlistEmpty   = document.getElementById('wishlistEmpty');
const wishlistLoading = document.getElementById('wishlistLoading');
const wishlistHeader  = document.getElementById('wishlistHeader');
const wishlistPrompt  = document.getElementById('wishlistLoginPrompt');
const wishlistCount   = document.getElementById('wishlistCount');

if (wishlistGrid) {
  waitForFirebase(() => {
    const user = getCurrentUser();
    if (!user) {
      wishlistLoading.style.display = 'none';
      wishlistPrompt.style.display  = 'block';
      return;
    }
    loadWishlist(user.uid);
  });
}

async function loadWishlist(uid) {
  waitForFirebase(async () => {
    try {
      const { doc, getDoc } = window._fb;
      const snap = await getDoc(doc(window._db, 'users', uid));
      wishlistLoading.style.display = 'none';

      if (!snap.exists()) {
        showEmptyWishlist(); return;
      }

      const data = snap.data();
      const items = data.wishlist || [];

      if (items.length === 0) {
        showEmptyWishlist(); return;
      }

      renderWishlist(items);
    } catch (err) {
      console.error('Wishlist load error:', err);
      wishlistLoading.style.display = 'none';
      showEmptyWishlist();
    }
  });
}

function showEmptyWishlist() {
  wishlistEmpty.style.display  = 'flex';
  wishlistGrid.style.display   = 'none';
  wishlistHeader.style.display = 'none';
}

function renderWishlist(items) {
  wishlistEmpty.style.display  = 'none';
  wishlistGrid.style.display   = 'grid';
  wishlistHeader.style.display = 'flex';
  wishlistCount.textContent    = items.length;

  wishlistGrid.innerHTML = items.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <div class="product-img-placeholder">
          <i class="fas fa-image"></i><span>Add Image</span>
        </div>
        <div class="product-badges">
          <span class="badge-new">Saved</span>
        </div>
        <button class="remove-wishlist" onclick="removeFromWishlist('${p.id}', this)" title="Remove">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category || ''}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">
          <span class="price">₹${Number(p.price).toLocaleString('en-IN')}</span>
          ${p.mrp ? `<span class="mrp">₹${Number(p.mrp).toLocaleString('en-IN')}</span>` : ''}
          ${p.discount ? `<span class="discount">${p.discount}% off</span>` : ''}
        </div>
        <button class="btn-add-cart" onclick="addToCartFromWishlist(${JSON.stringify(p).replace(/"/g, '&quot;')})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  // Card click → product detail
  wishlistGrid.querySelectorAll('.product-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.closest('.remove-wishlist') || e.target.closest('.btn-add-cart')) return;
      window.location.href = `product-detail.html?id=${card.dataset.id}`;
    });
  });
}

/* ── Remove from wishlist ─────────────── */
async function removeFromWishlist(productId, btn) {
  const user = getCurrentUser();
  if (!user) return;

  waitForFirebase(async () => {
    try {
      const { doc, getDoc, updateDoc } = window._fb;
      const userRef = doc(window._db, 'users', user.uid);
      const snap    = await getDoc(userRef);
      if (!snap.exists()) return;

      const items   = snap.data().wishlist || [];
      const updated = items.filter(p => String(p.id) !== String(productId));

      await updateDoc(userRef, { wishlist: updated });

      // Remove card from UI
      const card = btn.closest('.product-card');
      card.style.transition = 'opacity 0.3s, transform 0.3s';
      card.style.opacity    = '0';
      card.style.transform  = 'scale(0.9)';
      setTimeout(() => {
        card.remove();
        const remaining = wishlistGrid.querySelectorAll('.product-card').length;
        wishlistCount.textContent = remaining;
        if (remaining === 0) showEmptyWishlist();
      }, 300);

      showToast('Removed from Wishlist');
    } catch (err) {
      console.error('Remove wishlist error:', err);
      showToast('⚠️ Could not remove item');
    }
  });
}
window.removeFromWishlist = removeFromWishlist;

/* ── Clear all wishlist ───────────────── */
const clearBtn = document.getElementById('clearWishlistBtn');
if (clearBtn) {
  clearBtn.addEventListener('click', async () => {
    const user = getCurrentUser();
    if (!user) return;
    if (!confirm('Clear all wishlist items?')) return;

    waitForFirebase(async () => {
      try {
        const { doc, updateDoc } = window._fb;
        await updateDoc(doc(window._db, 'users', user.uid), { wishlist: [] });
        showEmptyWishlist();
        showToast('Wishlist cleared');
      } catch (err) {
        showToast('⚠️ Could not clear wishlist');
      }
    });
  });
}

/* ── Add to cart from wishlist ────────── */
function addToCartFromWishlist(product) {
  let cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
  const existing = cart.find(i => i.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  localStorage.setItem('resildas_cart', JSON.stringify(cart));
  if (typeof updateCartCount === 'function') updateCartCount();
  showToast(`🛍️ "${product.name}" added to cart!`);
}
window.addToCartFromWishlist = addToCartFromWishlist;

/* ════════════════════════════════════════
   GLOBAL WISHLIST TOGGLE (all pages)
   Call this when heart button clicked
════════════════════════════════════════ */
async function toggleWishlistItem(product) {
  const user = getCurrentUser();
  if (!user) {
    showToast('🔒 Please login to use Wishlist');
    sessionStorage.setItem('redirect_after_login', window.location.href);
    setTimeout(() => window.location.href = 'login.html', 1000);
    return false;
  }

  return new Promise((resolve) => {
    waitForFirebase(async () => {
      try {
        const { doc, getDoc, updateDoc } = window._fb;
        const userRef = doc(window._db, 'users', user.uid);
        const snap    = await getDoc(userRef);
        const items   = snap.exists() ? (snap.data().wishlist || []) : [];

        const exists = items.find(i => String(i.id) === String(product.id));
        let updated;

        if (exists) {
          updated = items.filter(i => String(i.id) !== String(product.id));
          showToast('Removed from Wishlist');
          resolve(false);
        } else {
          updated = [...items, product];
          showToast('❤️ Added to Wishlist!');
          resolve(true);
        }

        await updateDoc(userRef, { wishlist: updated });
      } catch (err) {
        console.error('Wishlist toggle error:', err);
        showToast('⚠️ Could not update wishlist');
        resolve(false);
      }
    });
  });
}
window.toggleWishlistItem = toggleWishlistItem;