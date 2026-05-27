// Main JavaScript File
document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    loadFeaturedProducts();
    loadArtisanStories();
    initBackToTop();
    initNewsletterForm();
    updateCartCount();
});
// ============================================
// HERO SLIDER - AUTOMATIC IMAGE SLIDER
// ============================================

let currentSlideIndex = 0;
let slideInterval;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // Normalize index
    if (index >= slides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }

    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    // Show current slide
    slides[currentSlideIndex].classList.add('active');

    // Activate current dot
    if (dots[currentSlideIndex]) {
        dots[currentSlideIndex].classList.add('active');
    }
}

function changeSlide(direction) {
    showSlide(currentSlideIndex + direction);
    resetInterval();
}

function currentSlide(index) {
    showSlide(index);
    resetInterval();
}

function startAutoSlide() {
    slideInterval = setInterval(() => {
        showSlide(currentSlideIndex + 1);
    }, 5000); // Ndryshon çdo 5 sekonda
}

function resetInterval() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Initialize slider when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    if (slides.length > 0) {
        startAutoSlide();
    }
});
// Navigation Menu Toggle
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Load Premium Products (4 products with Premium badge)
function loadFeaturedProducts() {
    const container = document.getElementById('premiumProducts');
    if (!container) return;

    // 4 Premium Products
    const premiumProducts = [
        {
            id: 1,
            name: "Qilim Tradicional Krujë",
            price_all: 12500,
            price_eur: 115,
            image: "assets/images/qilim.jpg",
            premium: true,
            description: "Qilim i punuar me dorë nga mjeshtrit e Krujës. Model tradicional shqiptar me motive ilire."
        },
        {
            id: 2,
            name: "Bizhuteri Filigran Argjendi",
            price_all: 8900,
            price_eur: 82,
            image: "assets/images/bizhuteri.jpg",
            premium: true,
            description: "Bizhuteri e punuar me teknikë filigrani, traditë e vjetër shqiptare nga mjeshtrit e Gjirokastrës."
        },
        {
            id: 4,
            name: "Fustan Tradicional Labëri",
            price_all: 18500,
            price_eur: 170,
            image: "assets/images/laberi.jpg",
            premium: true,
            description: "Fustan tradicional i punuar me dorë nga zonat e Labërisë. Model autentik i veshjes së grave labe."
        },
        {
            id: 6,
            name: "Unazë Filigran me Gurë",
            price_all: 5600,
            price_eur: 52,
            image: "assets/images/unaze.jpg",
            premium: true,
            description: "Unazë argjendi me teknikë filigrani dhe gurë natyralë, punuar me dorë nga mjeshtrit e Beratit."
        }
    ];

    const currentCurrency = localStorage.getItem('preferredCurrency') || 'ALL';
    const rate = 0.0092;

    container.innerHTML = premiumProducts.map(product => `
        <div class="product-card">
            <div class="product-badge">⭐ Premium</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price" data-price-all="${product.price_all}">
                    ${currentCurrency === 'EUR' ? '€ ' + (product.price_all * rate).toFixed(2) : 'L ' + product.price_all.toFixed(2)}
                </div>
                <p class="product-description">${product.description.substring(0, 80)}...</p>
                <div class="product-actions">
                    <button class="btn-add-to-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price_all})">
                        <i class="fas fa-shopping-bag"></i> Shto në shportë
                    </button>
                    <button class="btn-quick-view" onclick="quickView(${product.id}, '${product.image}', '${product.name}', ${product.price_all}, '${product.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Quick View Function - Shows Modal with Full Image
window.quickView = function (productId, productImage, productName, productPrice, productDesc) {
    const modal = document.getElementById('quickViewModal');
    const img = document.getElementById('quickViewImg');
    const title = document.getElementById('quickViewTitle');
    const price = document.getElementById('quickViewPrice');
    const desc = document.getElementById('quickViewDescription');
    const addBtn = document.getElementById('quickViewAddToCart');

    const currentCurrency = localStorage.getItem('preferredCurrency') || 'ALL';
    const rate = 0.0092;
    const formattedPrice = currentCurrency === 'EUR' ? '€ ' + (productPrice * rate).toFixed(2) : 'L ' + productPrice.toFixed(2);

    img.src = productImage;
    title.textContent = productName;
    price.textContent = formattedPrice;
    desc.textContent = productDesc || 'Produkt autentik shqiptar i punuar me dorë nga mjeshtrit tanë.';

    addBtn.onclick = function () {
        addToCart(productId, productName, productPrice);
        closeQuickView();
    };

    modal.classList.add('show');
};

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('show');
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('quickViewModal');
    if (event.target === modal) {
        closeQuickView();
    }
};

// Add to Cart Function - Fixed
window.addToCart = function (id, name, price) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('✓ Produkti u shtua në shportë!', 'success');
};

// Update Cart Count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = total;
    });
}

// Show Notification
function showNotification(message, type) {
    // Remove existing notification
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) existingNotif.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2500);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
});

// Quick View Function
window.quickView = function (id) {
    showNotification('Shiko shpejtë - Do të shtohet së shpejti', 'info');
};

// Load Artisan Stories with Read More functionality
function loadArtisanStories() {
    const container = document.getElementById('artisanStories');
    if (!container) return;

    const artisans = [
        { id: 1, name: "Fatmir Gjoka", location: "Gjirokastër", shortStory: "Mjeshtër i gdhendjes në dru për më shumë se 30 vjet.", fullStory: "Mjeshtër i gdhendjes në dru për më shumë se 30 vjet. Punimet e tij pasqyrojnë arkitekturën osmane të qytetit të gurit. Fatmiri ka trashëguar këtë zanat nga gjyshi i tij dhe vazhdon të punojë me teknikat tradicionale të shekullit XIX. Punimet e tij gjenden në koleksione private në të gjithë Evropën.", image: "https://placehold.co/100x100/b86f3c/white?text=Fatmir" },
        { id: 2, name: "Elena Prifti", location: "Krujë", shortStory: "Endëse e qilimave tradicionale, trashëgimtare e një familjeje artizanësh.", fullStory: "Endëse e qilimave tradicionale, trashëgimtare e një familjeje artizanësh që nga shekulli XIX. Elenja përdor ngjyra natyrale dhe modele që datojnë që nga periudha mesjetare. Qilimat e saj janë të njohur për cilësinë dhe qëndrueshmërinë e tyre.", image: "https://placehold.co/100x100/1e4a6b/white?text=Elena" }
    ];

    container.innerHTML = artisans.map(artisan => `
        <div class="story-card" id="story-card-${artisan.id}">
            <div class="story-image">
                <img src="${artisan.image}" alt="${artisan.name}">
            </div>
            <div class="story-content">
                <h3>${artisan.name}</h3>
                <p class="story-location"><i class="fas fa-map-marker-alt"></i> ${artisan.location}</p>
                <p class="story-text" id="story-text-${artisan.id}">${artisan.shortStory}</p>
                <button class="btn-read-more" onclick="toggleReadMore(${artisan.id}, '${artisan.shortStory}', '${artisan.fullStory.replace(/'/g, "\\'")}')">
                    Lexo më shumë <i class="fas fa-chevron-down"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Toggle Read More function
window.toggleReadMore = function (id, shortStory, fullStory) {
    const storyElement = document.getElementById(`story-text-${id}`);
    const button = storyElement.parentElement.querySelector('.btn-read-more');

    if (storyElement.textContent === shortStory) {
        storyElement.textContent = fullStory;
        button.innerHTML = 'Shfaq më pak <i class="fas fa-chevron-up"></i>';
    } else {
        storyElement.textContent = shortStory;
        button.innerHTML = 'Lexo më shumë <i class="fas fa-chevron-down"></i>';
    }
};
// Show Artisan Story
window.showArtisanStory = function (id) {
    showNotification('Historia e plotë e artizanit do të shtohet së shpejti', 'info');
};
// Butoni "Back to Top"
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
// Newsletter Form
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        if (email) {
            showNotification('Faleminderit për abonimin! Do të merrni 10% zbritje.', 'success');
            this.reset();
        }
    });
}

// Update Cart Count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Export functions for global use
window.updateCartCount = updateCartCount;
window.showNotification = showNotification;