// Currency Management
let currentCurrency = localStorage.getItem('preferredCurrency') || 'ALL';
const ALL_TO_EUR_RATE = 0.0092;

// Initialize Currency Switcher
function initCurrency() {
    const currencyBtns = document.querySelectorAll('.currency-btn');

    currencyBtns.forEach(btn => {
        if (btn.dataset.currency === currentCurrency) {
            btn.classList.add('active');
        }

        btn.addEventListener('click', function () {
            const newCurrency = this.dataset.currency;
            setCurrency(newCurrency);
        });
    });

    updateAllPrices();
}

// Set Currency
function setCurrency(currency) {
    currentCurrency = currency;
    localStorage.setItem('preferredCurrency', currency);

    // Update active state
    document.querySelectorAll('.currency-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.currency === currency) {
            btn.classList.add('active');
        }
    });

    updateAllPrices();
}

// Format Price Based on Currency
function formatPrice(priceALL) {
    if (currentCurrency === 'EUR') {
        return '€ ' + (priceALL * ALL_TO_EUR_RATE).toFixed(2);
    } else {
        return 'L ' + priceALL.toFixed(2);
    }
}

// Update All Prices on Page
function updateAllPrices() {
    // Update product prices
    const priceElements = document.querySelectorAll('.product-price');
    priceElements.forEach(el => {
        const priceALL = parseFloat(el.dataset.priceAll);
        if (!isNaN(priceALL)) {
            if (currentCurrency === 'EUR') {
                el.textContent = '€ ' + (priceALL * ALL_TO_EUR_RATE).toFixed(2);
            } else {
                el.textContent = 'L ' + priceALL.toFixed(2);
            }
        }
    });

    // Update tour prices
    const tourPriceElements = document.querySelectorAll('.tour-price .price');
    tourPriceElements.forEach(el => {
        const priceALL = parseFloat(el.dataset.priceAll);
        if (!isNaN(priceALL)) {
            if (currentCurrency === 'EUR') {
                el.textContent = '€ ' + (priceALL * ALL_TO_EUR_RATE).toFixed(2);
            } else {
                el.textContent = 'L ' + priceALL.toFixed(2);
            }
        }
    });

    // Update cart if on cart page
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
}

// Convert Price from ALL to EUR
function convertToEUR(priceALL) {
    return priceALL * ALL_TO_EUR_RATE;
}

// Convert Price from EUR to ALL
function convertToALL(priceEUR) {
    return priceEUR / ALL_TO_EUR_RATE;
}

// Get Current Currency Symbol
function getCurrencySymbol() {
    return currentCurrency === 'EUR' ? '€' : 'L';
}

// Get Current Currency Code
function getCurrencyCode() {
    return currentCurrency;
}

// Export functions for global use
window.initCurrency = initCurrency;
window.setCurrency = setCurrency;
window.formatPrice = formatPrice;
window.updateAllPrices = updateAllPrices;
window.getCurrencySymbol = getCurrencySymbol;
window.getCurrencyCode = getCurrencyCode;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initCurrency);