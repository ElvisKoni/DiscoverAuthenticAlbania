// API Base URL
const API_BASE_URL = 'backend/api/';

// Generic GET Request
async function apiGet(endpoint) {
    try {
        const response = await fetch(API_BASE_URL + endpoint);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API GET Error:', error);
        return null;
    }
}

// Generic POST Request
async function apiPost(endpoint, data) {
    try {
        const response = await fetch(API_BASE_URL + endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API POST Error:', error);
        return null;
    }
}

// Generic PUT Request
async function apiPut(endpoint, data) {
    try {
        const response = await fetch(API_BASE_URL + endpoint, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API PUT Error:', error);
        return null;
    }
}

// Generic DELETE Request
async function apiDelete(endpoint) {
    try {
        const response = await fetch(API_BASE_URL + endpoint, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API DELETE Error:', error);
        return null;
    }
}

// Product APIs
async function getProducts() {
    return await apiGet('products.php');
}

async function getProductById(id) {
    return await apiGet(`products.php?id=${id}`);
}

async function getProductsByCategory(category) {
    return await apiGet(`products.php?category=${category}`);
}

async function getFeaturedProducts() {
    return await apiGet('products.php?featured=true');
}

// Order APIs
async function createOrder(orderData) {
    return await apiPost('checkout.php', orderData);
}

async function getUserOrders() {
    return await apiGet('orders.php');
}

async function getOrderById(id) {
    return await apiGet(`orders.php?id=${id}`);
}

// User APIs
async function loginUser(credentials) {
    return await apiPost('auth/login.php', credentials);
}

async function registerUser(userData) {
    return await apiPost('auth/register.php', userData);
}

async function getUserProfile() {
    return await apiGet('user/profile.php');
}

async function updateUserProfile(profileData) {
    return await apiPut('user/profile.php', profileData);
}

// Cart APIs
async function getCart() {
    return await apiGet('cart.php');
}

async function addToCartAPI(productId, quantity = 1) {
    return await apiPost('cart.php', { product_id: productId, quantity: quantity });
}

async function updateCartItem(productId, quantity) {
    return await apiPut('cart.php', { product_id: productId, quantity: quantity });
}

async function removeFromCartAPI(productId) {
    return await apiDelete(`cart.php?product_id=${productId}`);
}

// Newsletter API
async function subscribeNewsletter(email) {
    return await apiPost('newsletter.php', { email: email });
}

// Artisan APIs
async function getArtisans() {
    return await apiGet('artisans.php');
}

async function getArtisanById(id) {
    return await apiGet(`artisans.php?id=${id}`);
}

// Export functions for global use
window.apiGet = apiGet;
window.apiPost = apiPost;
window.apiPut = apiPut;
window.apiDelete = apiDelete;
window.getProducts = getProducts;
window.getProductById = getProductById;
window.getProductsByCategory = getProductsByCategory;
window.getFeaturedProducts = getFeaturedProducts;
window.createOrder = createOrder;
window.getUserOrders = getUserOrders;
window.loginUser = loginUser;
window.registerUser = registerUser;
window.getUserProfile = getUserProfile;
window.updateUserProfile = updateUserProfile;
window.getCart = getCart;
window.addToCartAPI = addToCartAPI;
window.updateCartItem = updateCartItem;
window.removeFromCartAPI = removeFromCartAPI;
window.subscribeNewsletter = subscribeNewsletter;
window.getArtisans = getArtisans;
window.getArtisanById = getArtisanById;