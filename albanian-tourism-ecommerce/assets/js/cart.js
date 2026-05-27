// Cart Management JavaScript
let cartItems = [];

// Initialize Cart
function initCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
    }
    updateCartDisplay();
    updateCartCount();
}

// Add to Cart
function addToCart(productId, productName, price, quantity = 1) {
    const existingItem = cartItems.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cartItems.push({
            id: productId,
            name: productName,
            price: price,
            quantity: quantity
        });
    }

    saveCart();
    updateCartDisplay();
    showNotification('Produkti u shtua në shportë!', 'success');
}

// Remove from Cart
function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showNotification('Produkti u hoq nga shporta!', 'success');
}

// Update Quantity
function updateQuantity(productId, newQuantity) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartCount();
}

// Update Cart Count in Header
function updateCartCount() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

// Update Cart Display on Cart Page
function updateCartDisplay() {
    const cartContainer = document.getElementById('cartItems');
    if (!cartContainer) return;

    const currentCurrency = localStorage.getItem('preferredCurrency') || 'ALL';
    const rate = 0.0092;

    function formatPrice(price) {
        if (currentCurrency === 'EUR') {
            return '€ ' + (price * rate).toFixed(2);
        }
        return 'L ' + price.toFixed(2);
    }

    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Shporta juaj është bosh</p>
                <a href="products.html" class="btn btn-primary">Filloni Blerjen</a>
            </div>
        `;
        if (document.getElementById('subtotal')) {
            document.getElementById('subtotal').textContent = formatPrice(0);
            document.getElementById('cartTotal').textContent = formatPrice(0);
        }
        return;
    }

    let subtotal = 0;
    cartContainer.innerHTML = cartItems.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">${formatPrice(itemTotal)}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');

    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').textContent = formatPrice(subtotal);
        document.getElementById('cartTotal').textContent = formatPrice(subtotal);
    }
}

// Clear Entire Cart
function clearCart() {
    cartItems = [];
    saveCart();
    updateCartDisplay();
    showNotification('Shporta u pastrua!', 'success');
}

// Get Cart Total
function getCartTotal() {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Get Cart Items Count
function getCartCount() {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

// Show Notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<div class="notification-content"><span>${message}</span></div>`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Export functions for global use
window.initCart = initCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.getCartTotal = getCartTotal;
window.getCartCount = getCartCount;

// Initialize cart when DOM is ready
document.addEventListener('DOMContentLoaded', initCart);