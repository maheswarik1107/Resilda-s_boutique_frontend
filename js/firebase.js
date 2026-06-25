/* ═══════════════════════════════════════════
   RESILDA'S — firebase.js
   Initializes Firebase + Auth + Firestore
   Add <script type="module" src="js/firebase.js"></script>
   in EVERY html file, BEFORE other scripts that use it
═══════════════════════════════════════════ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
  arrayRemove
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCpVOykYV_Kqz_dh0IebLq-2zgIlsznbeE",
  authDomain: "resildas-fa23f.firebaseapp.com",
  projectId: "resildas-fa23f",
  storageBucket: "resildas-fa23f.firebasestorage.app",
  messagingSenderId: "457786417462",
  appId: "1:457786417462:web:7323db03879c36c3c5d397",
  measurementId: "G-XLEKFCZ7WV"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

/* ── Expose globally so non-module scripts (main.js etc) can use ── */
window._auth = auth;
window._db   = db;
window._fb   = {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
  arrayRemove
};

/* ── Track login state globally ── */
onAuthStateChanged(auth, (user) => {
  if (user) {
    localStorage.setItem('resildas_user', JSON.stringify({
      uid: user.uid,
      email: user.email,
      name: user.displayName || ''
    }));
  } else {
    localStorage.removeItem('resildas_user');
  }
  // Let other scripts know auth state is ready
  window.dispatchEvent(new CustomEvent('resildas-auth-ready', { detail: user }));
});