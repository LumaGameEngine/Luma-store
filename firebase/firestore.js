// firebase/firestore.js
import { db } from './config.js';
import { 
    collection, 
    doc, 
    getDocs, 
    getDoc, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    query, 
    where, 
    orderBy, 
    limit,
    setDoc
} from 'firebase/firestore';

// =====================================================
// PRODUCTS
// =====================================================

export async function getProducts() {
    const productsCol = collection(db, 'products');
    const snapshot = await getDocs(productsCol);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function getProduct(id) {
    const docRef = doc(db, 'products', id);
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function getProductsByCategory(category) {
    const productsCol = collection(db, 'products');
    const q = query(productsCol, where('category', '==', category));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function searchProducts(searchTerm) {
    const productsCol = collection(db, 'products');
    // Simple search - for production, use Algolia or Firestore text search
    const snapshot = await getDocs(productsCol);
    const all = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return all.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );
}

// =====================================================
// CART
// =====================================================

export async function getCart(userId) {
    const cartRef = doc(db, 'carts', userId);
    const snapshot = await getDoc(cartRef);
    return snapshot.exists() ? snapshot.data().items || [] : [];
}

export async function addToCart(userId, productId) {
    const cartRef = doc(db, 'carts', userId);
    const snapshot = await getDoc(cartRef);
    let items = snapshot.exists() ? snapshot.data().items || [] : [];
    if (!items.includes(productId)) {
        items.push(productId);
        await setDoc(cartRef, { userId, items, updatedAt: new Date() });
    }
    return items;
}

export async function removeFromCart(userId, productId) {
    const cartRef = doc(db, 'carts', userId);
    const snapshot = await getDoc(cartRef);
    let items = snapshot.exists() ? snapshot.data().items || [] : [];
    items = items.filter(id => id !== productId);
    await setDoc(cartRef, { userId, items, updatedAt: new Date() });
    return items;
}

// =====================================================
// WISHLIST
// =====================================================

export async function getWishlist(userId) {
    const wishlistRef = doc(db, 'wishlists', userId);
    const snapshot = await getDoc(wishlistRef);
    return snapshot.exists() ? snapshot.data().items || [] : [];
}

export async function addToWishlist(userId, productId) {
    const wishlistRef = doc(db, 'wishlists', userId);
    const snapshot = await getDoc(wishlistRef);
    let items = snapshot.exists() ? snapshot.data().items || [] : [];
    if (!items.includes(productId)) {
        items.push(productId);
        await setDoc(wishlistRef, { userId, items, updatedAt: new Date() });
    }
    return items;
}

export async function removeFromWishlist(userId, productId) {
    const wishlistRef = doc(db, 'wishlists', userId);
    const snapshot = await getDoc(wishlistRef);
    let items = snapshot.exists() ? snapshot.data().items || [] : [];
    items = items.filter(id => id !== productId);
    await setDoc(wishlistRef, { userId, items, updatedAt: new Date() });
    return items;
}

// =====================================================
// ORDERS
// =====================================================

export async function createOrder(userId, items, total) {
    const ordersCol = collection(db, 'orders');
    const order = {
        userId,
        items,
        total,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
    };
    const docRef = await addDoc(ordersCol, order);
    return { id: docRef.id, ...order };
}

export async function getOrders(userId) {
    const ordersCol = collection(db, 'orders');
    const q = query(ordersCol, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// =====================================================
// USERS
// =====================================================

export async function getUserProfile(userId) {
    const userRef = doc(db, 'users', userId);
    const snapshot = await getDoc(userRef);
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function createUserProfile(userId, data) {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
    });
    return { id: userId, ...data };
}

export async function updateUserProfile(userId, data) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
        ...data,
        updatedAt: new Date()
    });
}