// assets/js/app.js

// =====================================================
// CONFIG
// =====================================================
const USE_MOCK_DATA = true;  // Set to false when connecting Firebase

// =====================================================
// MOCK PRODUCTS
// =====================================================
export function getMockProducts() {
    return [
        {
            id: 'luma-engine',
            title: 'Luma Engine v0.1.0',
            creator: 'Luma Team',
            price: 0,
            free: true,
            rating: 5.0,
            downloads: 5123,
            category: 'official',
            subCategory: 'engine',
            thumbnail: 'https://picsum.photos/seed/luma/400/300',
            description: 'The core Luma Engine – lightweight 2D/3D with LOVE scripting (custom VM + bytecode).',
            tags: ['engine', 'free', 'love', 'vm']
        },
        {
            id: 'love-guide',
            title: 'LOVE Language Guide',
            creator: 'Luma Team',
            price: 0,
            free: true,
            rating: 4.9,
            downloads: 2048,
            category: 'learning',
            subCategory: 'documentation',
            thumbnail: 'https://picsum.photos/seed/love/400/300',
            description: 'Complete guide to the LOVE scripting language – custom VM with bytecode interpretation.',
            tags: ['love', 'documentation', 'free', 'vm']
        },
        {
            id: 'dl-shaders',
            title: 'DL-V1 Shader Pack',
            creator: 'ShaderWizard',
            price: 0,
            free: true,
            rating: 4.8,
            downloads: 876,
            category: 'shaders',
            subCategory: 'dl-v1',
            thumbnail: 'https://picsum.photos/seed/shaders/400/300',
            description: 'Free stylized shaders for the DL-V1 renderer – cel-shading, toon, and more.',
            tags: ['shaders', 'dl-v1', 'stylized', 'free']
        },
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
            thumbnail: 'https://picsum.photos/seed/islands/400/300',
            description: 'Stylized floating islands for DL-V1 – perfect for fantasy games.',
            tags: ['assets', 'dl-v1', 'stylized', 'fantasy']
        },
        {
            id: 'rpg-quest',
            title: 'RPG Quest: Lost Kingdom',
            creator: 'LumaGames',
            price: 14.99,
            free: false,
            rating: 4.7,
            downloads: 1234,
            category: 'games',
            subCategory: '2d',
            thumbnail: 'https://picsum.photos/seed/rpg/400/300',
            description: 'A classic 2D RPG with turn-based combat and pixel art.',
            tags: ['rpg', '2d', 'fantasy']
        },
        {
            id: 'anime-sprites',
            title: 'Anime Girl Sprites',
            creator: 'LumaArt',
            price: 9.99,
            free: false,
            rating: 4.5,
            downloads: 189,
            category: 'assets',
            subCategory: 'sprites',
            thumbnail: 'https://picsum.photos/seed/anime/400/300',
            description: 'A collection of anime-style character sprites for 2D games.',
            tags: ['anime', 'sprites', 'characters']
        },
        {
            id: 'fantasy-env',
            title: 'Fantasy Environment',
            creator: 'EnvironmentKing',
            price: 24.99,
            free: false,
            rating: 4.6,
            downloads: 156,
            category: 'assets',
            subCategory: 'environments',
            thumbnail: 'https://picsum.photos/seed/fantasy/400/300',
            description: 'High-quality fantasy environment for DL-V1 renderer.',
            tags: ['environment', 'fantasy', 'dl-v1']
        },
        {
            id: 'space-shooter',
            title: 'Space Shooter: Neon Wars',
            creator: 'IndieDev',
            price: 9.99,
            free: false,
            rating: 4.4,
            downloads: 876,
            category: 'games',
            subCategory: '2d',
            thumbnail: 'https://picsum.photos/seed/space/400/300',
            description: 'Fast-paced 2D shooter with neon aesthetics and particle effects.',
            tags: ['shooter', 'arcade', 'neon']
        }
    ];
}

// =====================================================
// STATE
// =====================================================
let products = [];

export async function loadProducts() {
    if (USE_MOCK_DATA) {
        products = getMockProducts();
        console.log(`📦 Mock: ${products.length} products loaded`);
        return products;
    }
    // Firebase integration coming in Phase 5
    try {
        // const snapshot = await getDocs(collection(db, 'products'));
        // products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // return products;
    } catch (error) {
        console.error('Failed to load products:', error);
        products = getMockProducts();
        return products;
    }
}

export function getProduct(id) {
    return products.find(p => p.id === id);
}

export function getProductsByCategory(category) {
    return products.filter(p => p.category === category);
}

export function searchProducts(query) {
    const q = query.toLowerCase();
    return products.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.creator.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
    );
}

// =====================================================
// CART (localStorage)
// =====================================================
export function getCart() {
    return JSON.parse(localStorage.getItem('luma_cart') || '[]');
}

export function addToCart(productId) {
    const cart = getCart();
    if (!cart.includes(productId)) {
        cart.push(productId);
        localStorage.setItem('luma_cart', JSON.stringify(cart));
        updateCartBadge();
    }
}

export function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(id => id !== productId);
    localStorage.setItem('luma_cart', JSON.stringify(cart));
    updateCartBadge();
}

export function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, id) => {
        const product = getProduct(id);
        return total + (product ? product.price : 0);
    }, 0);
}

// =====================================================
// WISHLIST (localStorage)
// =====================================================
export function getWishlist() {
    return JSON.parse(localStorage.getItem('luma_wishlist') || '[]');
}

export function addToWishlist(productId) {
    const wishlist = getWishlist();
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('luma_wishlist', JSON.stringify(wishlist));
        updateWishlistBadge();
    }
}

export function removeFromWishlist(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(id => id !== productId);
    localStorage.setItem('luma_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
}

// =====================================================
// UI HELPERS
// =====================================================
export function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) badge.textContent = getCart().length;
}

export function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) badge.textContent = getWishlist().length;
}

export function renderProducts(containerSelector, productList, limit = null) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    const items = limit ? productList.slice(0, limit) : productList;
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 col-span-full">
                <i class="fas fa-box-open text-4xl text-[#948FAD] mb-4"></i>
                <p class="text-[#948FAD]">No products found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = items.map(p => `
        <div class="product-card">
            <div class="thumbnail">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" />
                <span class="badge ${p.free ? 'badge-free' : 'badge-paid'}">
                    ${p.free ? 'Free' : '$' + p.price.toFixed(2)}
                </span>
                <div class="overlay">
                    <a href="/pages/product/index.html?id=${p.id}" class="btn btn-primary btn-sm">
                        <i class="fas fa-eye mr-1"></i> View
                    </a>
                </div>
            </div>
            <div class="info">
                <div class="title">${p.title}</div>
                <div class="creator">by ${p.creator}</div>
                <div class="meta">
                    <span><i class="fas fa-star text-yellow-500"></i> ${p.rating}</span>
                    <span><i class="fas fa-download"></i> ${p.downloads}</span>
                </div>
            </div>
        </div>
    `).join('');
}

export function renderFeaturedProducts(containerSelector) {
    const featured = products.filter(p => p.rating >= 4.8);
    renderProducts(containerSelector, featured.length > 0 ? featured : products, 4);
}

// =====================================================
// NAVBAR / FOOTER LOADERS
// =====================================================
export async function loadNavbar(containerId) {
    const container = document.querySelector(containerId);
    if (!container) return;
    
    try {
        const response = await fetch('/components/navbar.html');
        if (response.ok) {
            container.innerHTML = await response.text();
        } else {
            container.innerHTML = getFallbackNavbar();
        }
    } catch {
        container.innerHTML = getFallbackNavbar();
    }
    
    // Update badges after navbar loads
    updateCartBadge();
    updateWishlistBadge();
    
    // Setup mobile menu toggle
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.mobile-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
        });
    }
}

export async function loadFooter(containerId) {
    const container = document.querySelector(containerId);
    if (!container) return;
    
    try {
        const response = await fetch('/components/footer.html');
        if (response.ok) {
            container.innerHTML = await response.text();
        } else {
            container.innerHTML = getFallbackFooter();
        }
    } catch {
        container.innerHTML = getFallbackFooter();
    }
}

// =====================================================
// FALLBACK HTML
// =====================================================
function getFallbackNavbar() {
    return `
        <nav class="navbar">
            <div class="container">
                <a href="/" class="logo">
                    <span class="icon">L</span>
                    LumaStore
                </a>
                <div class="nav-links">
                    <a href="/pages/browse/index.html">Browse</a>
                    <a href="/pages/library/index.html">Library</a>
                    <div class="search">
                        <i class="fas fa-search icon"></i>
                        <input type="text" id="searchInput" placeholder="Search..." />
                    </div>
                </div>
                <div class="right">
                    <a href="/pages/wishlist/index.html" class="icon-btn">
                        <i class="fas fa-heart"></i>
                        <span class="badge wishlist">0</span>
                    </a>
                    <a href="/pages/cart/index.html" class="icon-btn">
                        <i class="fas fa-shopping-cart"></i>
                        <span class="badge cart">0</span>
                    </a>
                    <a href="/pages/login/index.html" class="btn btn-primary btn-sm hide-mobile">Sign In</a>
                    <button class="mobile-toggle"><i class="fas fa-bars"></i></button>
                </div>
            </div>
            <div class="mobile-menu">
                <a href="/pages/browse/index.html">Browse</a>
                <a href="/pages/library/index.html">Library</a>
                <a href="/pages/login/index.html">Sign In</a>
                <div class="search">
                    <i class="fas fa-search icon"></i>
                    <input type="text" placeholder="Search..." />
                </div>
            </div>
        </nav>
    `;
}

function getFallbackFooter() {
    return `
        <footer class="footer">
            <div class="container">
                <div class="brand">
                    <div style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:1.25rem;color:white;">
                        <span class="icon" style="width:32px;height:32px;border-radius:12px;background:linear-gradient(135deg,#FF2A85,#A127FF);display:flex;align-items:center;justify-content:center;font-size:14px;">L</span>
                        LumaStore
                    </div>
                    <p style="color:#948FAD;font-size:14px;margin-top:8px;">The official marketplace for the Luma Engine ecosystem.</p>
                    <div class="socials">
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-discord"></i></a>
                        <a href="#"><i class="fab fa-github"></i></a>
                    </div>
                </div>
                <div>
                    <h4>Categories</h4>
                    <ul>
                        <li><a href="/pages/browse/index.html?category=games">Games</a></li>
                        <li><a href="/pages/browse/index.html?category=assets">Assets</a></li>
                        <li><a href="/pages/browse/index.html?category=plugins">Plugins</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Creators</h4>
                    <ul>
                        <li><a href="/pages/creator/dashboard/index.html">Dashboard</a></li>
                        <li><a href="/pages/creator/upload/index.html">Upload</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Support</h4>
                    <ul>
                        <li><a href="/legal/terms.html">Terms</a></li>
                        <li><a href="/legal/privacy.html">Privacy</a></li>
                    </ul>
                </div>
                <div class="bottom">
                    &copy; 2026 Luma Store. Built with ❤️ by PrinceFlouz.
                </div>
            </div>
        </footer>
    `;
}

// =====================================================
// INIT
// =====================================================
export async function init() {
    await loadProducts();
}

// Auto-init if the page has a product grid
document.addEventListener('DOMContentLoaded', async () => {
    // Only auto-init if products are needed
    const featured = document.getElementById('featuredProducts');
    if (featured) {
        await init();
        renderFeaturedProducts('#featuredProducts');
    }
});