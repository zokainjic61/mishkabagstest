// Podatci o proizvodima i kontaktu
const productsData = [
    {
        "id": 1,
        "name": "Mishka Classic Tote",
        "price": 150,
        "image": "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=600&q=60",
        "category": "Tote",
        "colors": ["Crna", "Bež"],
        "description": "Klasična tote torba od prave kože."
    },
    {
        "id": 2,
        "name": "Mishka Crossbody Mini",
        "price": 90,
        "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=60",
        "category": "Crossbody",
        "colors": ["Crvena", "Kamel"],
        "description": "Kompaktna crossbody torbica idealna za svaki dan."
    },
    {
        "id": 3,
        "name": "Mishka Evening Clutch",
        "price": 110,
        "image": "https://images.unsplash.com/photo-1562158074-ead89b77f408?auto=format&fit=crop&w=600&q=60",
        "category": "Clutch",
        "colors": ["Zlatna", "Srebrna"],
        "description": "Elegantna clutch torbica za večernje prilike."
    },
    {
        "id": 4,
        "name": "Mishka City Backpack",
        "price": 130,
        "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=60",
        "category": "Backpack",
        "colors": ["Maslinasta", "Crna"],
        "description": "Stilski ruksak za urbane žene u pokretu."
    }
];

const contactData = {
    "phone": "+387 36 890 123",
    "email": "info@mishka-bags.com",
    "address": "Ulica Kralja Tomislava 15, 88300 Čapljina, BiH"
};

// Stanje aplikacije
let wishlist = [];
let filteredProducts = [...productsData];
let currentProduct = null;

// DOM elementi
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const colorFilter = document.getElementById('colorFilter');
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistSidebar = document.getElementById('wishlistSidebar');
const wishlistClose = document.getElementById('wishlistClose');
const wishlistItems = document.getElementById('wishlistItems');
const wishlistTotal = document.getElementById('wishlistTotal');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');
const colorSelect = document.getElementById('colorSelect');
const addToCartBtn = document.getElementById('addToCartBtn');
const contactForm = document.getElementById('contactForm');
const heroCta = document.getElementById('heroCta');

// Inicijalizacija aplikacije
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    updateWishlistUI();
});

// Event listeneri
function setupEventListeners() {
    // Filteri
    categoryFilter.addEventListener('change', filterProducts);
    colorFilter.addEventListener('change', filterProducts);
    
    // Wishlist
    wishlistBtn.addEventListener('click', toggleWishlistSidebar);
    wishlistClose.addEventListener('click', closeWishlistSidebar);
    
    // Modal
    modalClose.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', function(e) {
        if (e.target === productModal) {
            closeProductModal();
        }
    });
    
    // Dodaj u košaricu
    addToCartBtn.addEventListener('click', function() {
        const selectedColor = colorSelect.value;
        alert(`Proizvod "${currentProduct.name}" u boji "${selectedColor}" je dodan u košaricu!`);
        closeProductModal();
    });
    
    // Kontakt forma
    contactForm.addEventListener('submit', handleContactForm);
    
    // Hero CTA
    heroCta.addEventListener('click', function() {
        document.getElementById('catalog').scrollIntoView({
            behavior: 'smooth'
        });
    });
    
    // Smooth scroll za navigaciju
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Renderovanje proizvoda
function renderProducts() {
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products"><p>Nema proizvoda koji odgovaraju vašim kriterijima.</p></div>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Kreiranje kartice proizvoda
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <button class="wishlist-heart ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.price}€</div>
            <div class="product-actions">
                <button class="btn btn-details" data-product-id="${product.id}">Detalji</button>
            </div>
        </div>
    `;
    
    // Event listeneri za karticu
    const wishlistHeart = card.querySelector('.wishlist-heart');
    const detailsBtn = card.querySelector('.btn-details');
    
    wishlistHeart.addEventListener('click', function() {
        toggleWishlist(product.id);
    });
    
    detailsBtn.addEventListener('click', function() {
        openProductModal(product);
    });
    
    return card;
}

// Filtriranje proizvoda
function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const selectedColor = colorFilter.value;
    
    filteredProducts = productsData.filter(product => {
        const categoryMatch = !selectedCategory || product.category === selectedCategory;
        const colorMatch = !selectedColor || product.colors.includes(selectedColor);
        return categoryMatch && colorMatch;
    });
    
    renderProducts();
}

// Wishlist funkcionalnost
function toggleWishlist(productId) {
    const product = productsData.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
    } else {
        wishlist.push(product);
    }
    
    updateWishlistUI();
    renderProducts(); // Re-render da se updateuje srce
}

function updateWishlistUI() {
    wishlistCount.textContent = wishlist.length;
    renderWishlistItems();
    updateWishlistTotal();
}

function renderWishlistItems() {
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<div class="wishlist-empty">Vaša lista želja je prazna</div>';
        return;
    }
    
    wishlistItems.innerHTML = '';
    wishlist.forEach(product => {
        const item = document.createElement('div');
        item.className = 'wishlist-item';
        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="wishlist-item-info">
                <div class="wishlist-item-name">${product.name}</div>
                <div class="wishlist-item-price">${product.price}€</div>
            </div>
            <button class="wishlist-remove" data-product-id="${product.id}">×</button>
        `;
        
        const removeBtn = item.querySelector('.wishlist-remove');
        removeBtn.addEventListener('click', function() {
            toggleWishlist(product.id);
        });
        
        wishlistItems.appendChild(item);
    });
}

function updateWishlistTotal() {
    const total = wishlist.reduce((sum, product) => sum + product.price, 0);
    wishlistTotal.textContent = `${total}€`;
}

function toggleWishlistSidebar() {
    wishlistSidebar.classList.toggle('hidden');
}

function closeWishlistSidebar() {
    wishlistSidebar.classList.add('hidden');
}

// Modal funkcionalnost
function openProductModal(product) {
    currentProduct = product;
    
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalTitle.textContent = product.name;
    modalPrice.textContent = `${product.price}€`;
    modalDescription.textContent = product.description;
    
    // Popuni opcije boja
    colorSelect.innerHTML = '';
    product.colors.forEach(color => {
        const option = document.createElement('option');
        option.value = color;
        option.textContent = color;
        colorSelect.appendChild(option);
    });
    
    productModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    productModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    currentProduct = null;
}

// Kontakt forma
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();
    
    // Jednostavna validacija
    if (!name || !email || !message) {
        alert('Molimo vas da popunite sva polja!');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Molimo vas da unesete važeću email adresu!');
        return;
    }
    
    // Simulacija slanja
    alert('Hvala na poruci! Odgovorićemo vam u najkraćem mogućem roku.');
    contactForm.reset();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Scroll efekti za navigaciju
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#FFFFFF';
        navbar.style.backdropFilter = 'none';
    }
});

// Zatvaranje modala i sidebar-a na ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (!productModal.classList.contains('hidden')) {
            closeProductModal();
        }
        if (!wishlistSidebar.classList.contains('hidden')) {
            closeWishlistSidebar();
        }
    }
});

// Responsive navigation toggle (za mobilne uređaje)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Lazy loading za slike
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Smooth reveal animacije
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    document.querySelectorAll('.product-card, .contact-info, .contact-form-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicijalizuj animacije nakon učitavanja stranice
window.addEventListener('load', function() {
    setupScrollAnimations();
    setupLazyLoading();
});

// Utility funkcije
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimizacija za scroll
const optimizedScrollHandler = debounce(function() {
    // Scroll logic here if needed
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);