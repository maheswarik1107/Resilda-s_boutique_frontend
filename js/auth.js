/* ═══════════════════════════════════════════
   RESILDA'S — auth.js
   Login / Register logic (uses firebase.js globals)
═══════════════════════════════════════════ */

/* ── Tab Switching ────────────────────── */
const authTabs  = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');

function switchTab(tab) {
  authTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  authForms.forEach(f => f.classList.remove('active'));
  document.getElementById(tab + 'Form').classList.add('active');
}

authTabs.forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

document.querySelectorAll('[data-switch]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(link.dataset.switch);
  });
});

/* ── Password Show/Hide ──────────────── */
document.querySelectorAll('.toggle-pass').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    const icon  = btn.querySelector('i');
    if (input.type === 'password') {
      input.type = 'text';
      icon.className = 'fas fa-eye-slash';
    } else {
      input.type = 'password';
      icon.className = 'far fa-eye';
    }
  });
});

/* ── Helper: set loading state ───────── */
function setLoading(form, loading) {
  const btn = form.querySelector('.auth-submit');
  const text = btn.querySelector('.btn-text');
  const spinner = btn.querySelector('.fa-spinner');
  btn.disabled = loading;
  spinner.style.display = loading ? 'inline-block' : 'none';
  text.style.opacity = loading ? '0.6' : '1';
}

/* ── Friendly error messages ─────────── */
function friendlyError(code) {
  const map = {
    'auth/email-already-in-use': 'This email is already registered. Try logging in.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-credential': 'Incorrect email or password.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
  };
  return map[code] || 'Something went wrong. Please try again.';
}

/* ── Wait for firebase.js to load ────── */
function waitForFirebase(callback) {
  if (window._auth && window._fb) { callback(); return; }
  const check = setInterval(() => {
    if (window._auth && window._fb) {
      clearInterval(check);
      callback();
    }
  }, 100);
}

/* ── LOGIN ────────────────────────────── */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    setLoading(loginForm, true);

    waitForFirebase(async () => {
      formSubmitting = true;
      try {
        const { signInWithEmailAndPassword } = window._fb;
        await signInWithEmailAndPassword(window._auth, email, password);
        showToast('✅ Welcome back!');
        setTimeout(() => {
          // Redirect to where they came from, or homepage
          const redirect = sessionStorage.getItem('redirect_after_login') || 'index.html';
          sessionStorage.removeItem('redirect_after_login');
          window.location.href = redirect;
        }, 800);
      } catch (err) {
        setLoading(loginForm, false);
        showToast('⚠️ ' + friendlyError(err.code));
      }
    });
  });
}

/* ── REGISTER ─────────────────────────── */
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name     = document.getElementById('registerName').value.trim();
    const email    = document.getElementById('registerEmail').value.trim();
    const phone    = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;

    setLoading(registerForm, true);

    waitForFirebase(async () => {
      formSubmitting = true;
      try {
        const { createUserWithEmailAndPassword, updateProfile, doc, setDoc } = window._fb;
        const userCred = await createUserWithEmailAndPassword(window._auth, email, password);

        // Set display name
        await updateProfile(userCred.user, { displayName: name });

        // Create user doc in Firestore
        await setDoc(doc(window._db, 'users', userCred.user.uid), {
          name,
          email,
          phone,
          wishlist: [],
          createdAt: new Date().toISOString()
        });

        showToast('🎉 Account created! Welcome to Resilda\'s');
        setTimeout(() => {
          const redirect = sessionStorage.getItem('redirect_after_login') || 'index.html';
          sessionStorage.removeItem('redirect_after_login');
          window.location.href = redirect;
        }, 800);
      } catch (err) {
        setLoading(registerForm, false);
        showToast('⚠️ ' + friendlyError(err.code));
      }
    });
  });
}

/* ── If already logged in, redirect away from login page ── */
let formSubmitting = false;

waitForFirebase(() => {
  window.addEventListener('resildas-auth-ready', (e) => {
    if (formSubmitting) return; // skip if we're in the middle of login/register
    if (e.detail && window.location.pathname.includes('login.html')) {
      showToast('You are already logged in');
      setTimeout(() => window.location.href = 'index.html', 800);
    }
  });
});