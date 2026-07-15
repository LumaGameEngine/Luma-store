// firebase/config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// =====================================================
// YOUR FIREBASE CONFIG
// =====================================================

const firebaseConfig = {
  apiKey: "AIzaSyA794-uFOuOPnDGnwnbC8ScMbucovd86T8",
  authDomain: "lumagamestore.firebaseapp.com",
  projectId: "lumagamestore",
  storageBucket: "lumagamestore.firebasestorage.app",
  messagingSenderId: "959954853290",
  appId: "1:959954853290:web:b1af703fb6d6b3e1d1dfd3"
};

// =====================================================
// INITIALIZE FIREBASE
// =====================================================

const app = initializeApp(firebaseConfig);

// =====================================================
// EXPORT SERVICES
// =====================================================

// Firestore
export const db = getFirestore(app);
export const timestamp = serverTimestamp;

// Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Storage (for product uploads)
export const storage = getStorage(app);

// =====================================================
// AUTH HELPERS (convenience functions)
// =====================================================

// Sign in with email/password
export async function signInWithEmail(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    console.error('Login error:', error);
    return { user: null, error: error.message };
  }
}

// Sign up with email/password
export async function signUpWithEmail(email, password, displayName) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // Update profile with display name
    await updateProfile(userCredential.user, { displayName });
    return { user: userCredential.user, error: null };
  } catch (error) {
    console.error('Signup error:', error);
    return { user: null, error: error.message };
  }
}

// Sign in with Google
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { user: result.user, error: null };
  } catch (error) {
    console.error('Google login error:', error);
    return { user: null, error: error.message };
  }
}

// Sign out
export async function signOutUser() {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    console.error('Signout error:', error);
    return { error: error.message };
  }
}

// Auth state observer
export function onAuthStateChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// =====================================================
// STORAGE HELPERS (for product uploads)
// =====================================================

// Upload a product thumbnail
export async function uploadProductImage(file, productId) {
  try {
    const storageRef = ref(storage, `products/${productId}/${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return { url: downloadUrl, error: null };
  } catch (error) {
    console.error('Upload error:', error);
    return { url: null, error: error.message };
  }
}

// =====================================================
// FIRESTORE HELPERS (optional – for later)
// =====================================================

// You'll add more Firestore helpers here when you connect products
// e.g., addProduct, deleteProduct, loadProducts, etc.