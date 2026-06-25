/* ═══════════════════════════════════════════
   RESILDA'S — checkout.js
═══════════════════════════════════════════ */

// ── Load cart items ──────────────────────
const cart = JSON.parse(localStorage.getItem('resildas_cart') || '[]');
const orderItemsEl = document.getElementById('orderItems');
const checkoutGrid = document.getElementById('checkoutGrid');
const emptyCartMsg = document.getElementById('emptyCartMsg');

if (cart.length === 0) {
  checkoutGrid.style.display = 'none';
  emptyCartMsg.style.display = 'flex';
} else {
  renderOrderSummary();
  prefillUserDetails();
}

function renderOrderSummary() {
  let subtotal = 0;
  orderItemsEl.innerHTML = cart.map(item => {
    subtotal += item.price * item.qty;
    return `
      <div class="order-item">
        <div class="order-item-img"><i class="fas fa-image"></i></div>
        <div class="order-item-info">
          <p class="order-item-name">${item.name}</p>
          <p class="order-item-meta">Qty: ${item.qty}</p>
          <p class="order-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</p>
        </div>
      </div>`;
  }).join('');

  const shipping = 0;
  const grand    = subtotal + shipping;

  document.getElementById('subtotal').textContent  = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('shipping').textContent  = shipping === 0 ? 'FREE' : `₹${shipping}`;
  document.getElementById('grandTotal').textContent = `₹${grand.toLocaleString('en-IN')}`;

  if (shipping === 0) {
    document.getElementById('shipping').classList.add('free-ship');
  }

  window._orderSubtotal = subtotal;
  window._orderGrand    = grand;
}

// ── Prefill if logged in ─────────────────
function prefillUserDetails() {
  const user = localStorage.getItem('resildas_user');
  if (!user) return;
  const parsed = JSON.parse(user);
  if (parsed.name)  document.getElementById('fullName').value = parsed.name;
  if (parsed.email) document.getElementById('email').value    = parsed.email;
  if (parsed.phone) document.getElementById('phone').value    = parsed.phone;
}

// ── Payment method selection ─────────────
document.querySelectorAll('.payment-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    opt.querySelector('input').checked = true;
    const method = opt.querySelector('input').value;
    const btn    = document.getElementById('placeOrderText');
    if (method === 'online')    btn.textContent = '💳 Pay Now';
    if (method === 'cod')       btn.textContent = '📦 Place Order (COD)';
    if (method === 'whatsapp')  btn.textContent = '💬 Order via WhatsApp';
  });
});


// ── Form Submit ──────────────────────────
document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const method = document.querySelector('input[name="payment"]:checked').value;

  // Collect address
  const address = {
    name:     document.getElementById('fullName').value,
    phone:    document.getElementById('phone').value,
    email:    document.getElementById('email').value,
    address1: document.getElementById('address1').value,
    address2: document.getElementById('address2').value,
    city:     document.getElementById('city').value,
    state:    document.getElementById('state').value,
    pincode:  document.getElementById('pincode').value,
  };

  // WhatsApp order
  if (method === 'whatsapp') {
    const items = cart.map(i => `• ${i.name} x${i.qty} = ₹${(i.price*i.qty).toLocaleString('en-IN')}`).join('\n');
    const msg   = `Hi Resilda's! I'd like to place an order:\n\n${items}\n\nTotal: ₹${window._orderGrand?.toLocaleString('en-IN')}\n\nDeliver to:\n${address.name}\n${address.address1}, ${address.city} - ${address.pincode}\nPhone: ${address.phone}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`, '_blank');
    return;
  }

  // COD order
  if (method === 'cod') {
    await placeOrder(address, 'COD', null);
    return;
  }

  // Online payment via Razorpay
  if (method === 'online') {
    initiateRazorpay(address);
  }
});

// ── Razorpay Payment ─────────────────────
async function initiateRazorpay(address) {
  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/api/payment/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: window._orderGrand || 0,
      }),
    });

    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || "Order creation failed");
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Resilda's Boutique",
        description: `Order - ${cart.length} item(s)`,
        order_id: data.order.id,

        prefill: {
          name: address.name,
          email: address.email,
          contact: address.phone,
        },

        theme: {
          color: "#D4A017",
        },

        handler: async (response) => {
          const verifyRes = await fetch("http://localhost:5000/api/payment/verify-payment", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            await placeOrder(address, "Online", response.razorpay_payment_id);
          } else {
            showToast("Payment verification failed");
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            showToast("Payment cancelled");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    };

    document.body.appendChild(script);
  } catch (error) {
    console.error("Payment error:", error);
    showToast("Payment failed. Please try again.");
    setLoading(false);
  }
}

// ── Save Order to Firestore ──────────────
async function placeOrder(address, paymentMethod, paymentId) {
  setLoading(true);

  const orderId  = 'ORD' + Date.now();
  const user     = localStorage.getItem('resildas_user');
  const userData = user ? JSON.parse(user) : null;

  const orderData = {
    orderId,
    items:         cart,
    address,
    paymentMethod,
    paymentId:     paymentId || null,
    total:         window._orderGrand,
    status:        'Placed',
    userId:        userData?.uid || null,
    userEmail:     userData?.email || address.email,
    createdAt:     new Date().toISOString(),
  };

  try {
    // Save to Firestore if available
    if (window._db && window._fb) {
      const { doc, setDoc } = window._fb;
      await setDoc(doc(window._db, 'orders', orderId), orderData);
    }

    // Clear cart
    localStorage.removeItem('resildas_cart');

    // Show success
    showSuccessModal(orderId);
  } catch (err) {
    console.error('Order save error:', err);
    // Still show success even if Firestore fails
    localStorage.removeItem('resildas_cart');
    showSuccessModal(orderId);
  }

  setLoading(false);
}

function setLoading(loading) {
  const btn     = document.getElementById('placeOrderBtn');
  const spinner = document.getElementById('placeOrderSpinner');
  const text    = document.getElementById('placeOrderText');
  btn.disabled         = loading;
  spinner.style.display = loading ? 'inline-block' : 'none';
  text.style.opacity   = loading ? '0.6' : '1';
}

function showSuccessModal(orderId) {
  document.getElementById('orderId').textContent = orderId;
  document.getElementById('successOverlay').classList.add('open');
  document.getElementById('successModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}