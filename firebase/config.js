// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA794-uFOuOPnDGnwnbC8ScMbucovd86T8",
  authDomain: "lumagamestore.firebaseapp.com",
  projectId: "lumagamestore",
  storageBucket: "lumagamestore.firebasestorage.app",
  messagingSenderId: "959954853290",
  appId: "1:959954853290:web:b1af703fb6d6b3e1d1dfd3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;