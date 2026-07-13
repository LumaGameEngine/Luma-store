// assets/js/app.js

// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

async function initApp() {
    try {
        // Load user state
        await loadUserState();
        
        // Setup UI
        setupUI();
        
        // Load products
        await loadProducts();
        
        // Setup event listeners
        setupEventListeners();
        
        console.log('🚀 Luma Store initialized');
    } catch (error) {
        console.error('❌ Initialization failed:', error);
    }
}

// =====================================================
// USER STATE
// =====================================================

let currentUser = null;

async function loadUserState() {
    // In production, check Firebase Auth
    const savedUser = localStorage.getItem('luma_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    updateUserUI();
}

function updateUserUI() {
    const userMenu = document.getElementById('userMenu');
    const authButtons = document.getElementById('authButtons');
    
    if (!userMenu || !authButtons) return;
    
    if (currentUser) {
        userMenu.classList.remove('hidden');
        authButtons.classList.add('hidden');
        document.getElementById('userName').textContent = currentUser.displayName || 'User';
    } else {
        userMenu.classList.add('hidden');
        authButtons.classList.remove('hidden');
    }
}

// =====================================================
// UI SETUP
// =====================================================

function setupUI() {
    // Load navbar if it exists
    const navbar = document.getElementById('navbar');
    if (navbar) {
        fetch('/assets/components/navbar.html')
            .then(r => r.text())
            .then(html => navbar.innerHTML = html)
            .catch(() => console.log('Navbar not found'));
    }
    
    // Load footer if it exists
    const footer = document.getElementById('footer');
    if (footer) {
        fetch('/assets/components/footer.html')
            .then(r => r.text())
            .then(html => footer.innerHTML = html)
            .catch(() => console.log('Footer not found'));
    }
}

// =====================================================
// PRODUCTS
// =====================================================

let products = [];

async function loadProducts() {
    // In production, fetch from Firebase Firestore
    // For now, use mock data
    products = getMockProducts();
    return products;
}

function getMockProducts() {
    return [
        {
            id: 'floating-islands',
            title: 'Floating Islands Pack',
            creator: 'PrinceFlouz',
            price: 14.99,
            free: false,
            rating: 4.8,
            downloads: 234,
            category: 'assets',
            subCategory: 'dl-v1',
            thumbnail: '/assets/images/products/floating-islands.jpg',
            description: 'A beautiful collection of stylized floating islands for DL-V1.',
            tags: ['DL-V1', 'Stylized', 'Anime', 'Fantasy']
        },
        {
            id: 'anime-girl-sprites',
            title: 'Anime Girl Sprites',
            creator: 'LumaArt',
            price: 9.99,
            free: false,
            rating: 4.5,
            downloads: 189,
            category: 'assets',
            subCategory: 'sprites',
            thumbnail: '/assets/images/products/anime-sprites.jpg',
            description: 'A collection of anime-style character sprites.',
            tags: ['Anime', 'Sprites', 'Characters']
        },
        {
            id: 'dl-v1-shaders',
            title: 'DL-V1 Shader Pack',
            creator: 'ShaderWizard',
            price: 0,
            free: true,
            rating: 4.9,
            downloads: 512,
            category: 'shaders',
            subCategory: 'dl-v1',
            thumbnail: '/assets/images/products/dl-shaders.jpg',
            description: 'Free DL-V1 shaders for your Luma projects.',
            tags: ['Shaders', 'DL-V1', 'Free']
        },
        {
            id: 'fantasy-environment',
            title: 'Fantasy Environment',
            creator: 'EnvironmentKing',
            price: 24.99,
            free: false,
            rating: 4.7,
            downloads: 156,
            category: 'assets',
            subCategory: 'environments',
            thumbnail: '/assets/images/products/fantasy-env.jpg',
            description: 'A high-quality fantasy environment for DL-V1.',
            tags: ['Environment', 'Fantasy', 'DL-V1']
        }
    ];
}

function getProduct(id) {
    return products.find(p => p.id === id);
}

function getProductsByCategory(category) {
    return products.filter(p => p.category === category);
}

function searchProducts(query) {
    const q = query.toLowerCase();
    return products.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.creator.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
    );
}

// =====================================================
// CART
// =====================================================

function getCart() {
    return JSON.parse(localStorage.getItem('luma_cart') || '[]');
}

function addToCart(productId) {
    const cart = getCart();
    if (!cart.includes(productId)) {
        cart.push(productId);
        localStorage.setItem('luma_cart', JSON.stringify(cart));
        updateCartBadge();
    }
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(id => id !== productId);
    localStorage.setItem('luma_cart', JSON.stringify(cart));
    updateCartBadge();
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, id) => {
        const product = getProduct(id);
        return total + (product ? product.price : 0);
    }, 0);
}

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        badge.textContent = getCart().length;
    }
}

// =====================================================
// WISHLIST
// =====================================================

function getWishlist() {
    return JSON.parse(localStorage.getItem('luma_wishlist') || '[]');
}

function addToWishlist(productId) {
    const wishlist = getWishlist();
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('luma_wishlist', JSON.stringify(wishlist));
        updateWishlistBadge();
    }
}

function removeFromWishlist(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(id => id !== productId);
    localStorage.setItem('luma_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
}

function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) {
        badge.textContent = getWishlist().length;
    }
}

// =====================================================
// EVENT LISTENERS
// =====================================================

function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const query = encodeURIComponent(this.value);
                window.location.href = `/pages/search/index.html?q=${query}`;
            }
        });
    }
    
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
}

// =====================================================
// EXPORTS
// =====================================================

window.LumaStore = {
    currentUser,
    products,
    getProduct,
    getProductsByCategory,
    searchProducts,
    getCart,
    addToCart,
    removeFromCart,
    getCartTotal,
    getWishlist,
    addToWishlist,
    removeFromWishlist
};