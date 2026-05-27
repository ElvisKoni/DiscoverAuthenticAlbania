// Language Management - Complete Version
let currentLanguage = localStorage.getItem('preferredLanguage') || 'sq';

// Complete Translations Dictionary
const translations = {
    sq: {
        // Header
        'login': 'Hyni',
        'home': 'Kryefaqja',
        'souvenirs': 'Produkte',
        'artisans': 'Artizanët',
        'about': 'Rreth Nesh',
        'contact': 'Kontakt',
        'search_placeholder': 'Kërko produkte...',

        // Hero Section
        'hero_title': 'Zbuloni Shqipërinë Autentike',
        'hero_subtitle': 'Produkte Artizanale dhe Përvoja të Paharrueshme',
        'explore_collection': 'Eksploro Koleksionin',

        // Categories
        'featured_categories': 'Kategoritë Kryesore',
        'artisan_souvenirs': 'Suvenire Artizanale',
        'artisan_souvenirs_desc': 'Punime unike të punuara me dorë nga mjeshtrit shqiptarë',
        'authentic_products': 'Produkte Autentike',
        'authentic_products_desc': 'Artizanat, veshje tradicionale dhe bizhuteri filigran',
        'view_products': 'Shiko Produktet',
        'view_packages': 'Shiko Paketat',

        // Curator / Premium Collection
        'curator_selection': 'Koleksioni Premium',
        'curator_selection_desc': 'Produktet më ekskluzive të përzgjedhura posaçërisht për ju',

        // Artisan Stories
        'artisan_stories': 'Historitë e Artizanëve',
        'read_more': 'Lexo më shumë',
        'read_less': 'Shfaq më pak',

        // Newsletter
        'newsletter_title': 'Abonohu në Newsletter',
        'newsletter_desc': 'Merrni 10% zbritje në porosinë tuaj të parë',
        'subscribe': 'Abonohu',
        'your_email': 'Email-i juaj',

        // Footer
        'quick_links': 'Lidhje të Shpejta',
        'about_us': 'Rreth Nesh',
        'contact_us': 'Kontakt',
        'shipping_info': 'Informacion Dërgese',
        'returns_policy': 'Politika e Kthimit',
        'contact_info': 'Kontakt',
        'follow_us': 'Na Ndiqni',
        'footer_description': 'Duke promovuar trashëgiminë kulturore shqiptare përmes produkteve autentike dhe përvojave të paharrueshme turistike.',
        'all_rights': 'Të gjitha të drejtat e rezervuara',

        // Products Page
        'all_products': 'Të gjitha Produktet',
        'all_products_desc': 'Zbuloni koleksionin tonë të produkteve autentike shqiptare',
        'filter_category': 'Kategoritë',
        'filter_sort': 'Rendit sipas',
        'sort_default': 'Default',
        'sort_price_low': 'Çmimi: Nga më i ulëti',
        'sort_price_high': 'Çmimi: Nga më i larti',
        'sort_name_asc': 'Emri: A-Z',
        'sort_name_desc': 'Emri: Z-A',
        'filter_premium': 'Statusi',
        'all_items': 'Të gjitha',
        'premium_only': 'Vetëm Premium',
        'standard_only': 'Vetëm Standard',
        'add_to_cart': 'Shto në shportë',
        'quick_view': 'Shiko shpejt',
        'no_products': 'Nuk u gjet asnjë produkt',
        'reset_filters': 'Rivendos filtrat',
        'products_found': 'U gjetën produkte',
        'product_found': 'U gjet produkt',

        // Cart Page
        'cart_title': 'Shporta e Blerjeve',
        'cart_empty': 'Shporta juaj është bosh',
        'cart_subtotal': 'Nëntotali',
        'cart_shipping': 'Transporti',
        'cart_total': 'Totali',
        'free_shipping': 'Falas',
        'checkout': 'Vazhdo Porosinë',
        'continue_shopping': 'Vazhdo Blerjen',
        'remove': 'Hiq',

        // Checkout Page
        'checkout_title': 'Porositja',
        'checkout_subtitle': 'Plotësoni të dhënat për të përfunduar porosinë',
        'personal_info': 'Të dhënat personale',
        'full_name': 'Emri i plotë',
        'email': 'Email',
        'phone': 'Numri i telefonit',
        'shipping_address': 'Adresa e dërgesës',
        'address': 'Adresa',
        'city': 'Qyteti',
        'zip_code': 'Kodi Postar',
        'notes': 'Shënime shtesë',
        'payment_method': 'Mënyra e pagesës',
        'card_payment': 'Kartë Krediti/Debiti',
        'paypal': 'PayPal',
        'bank_transfer': 'Transfertë Bankare',
        'cash_on_delivery': 'Pagesë me Dorëzim',
        'order_summary': 'Përmbledhja e Porosisë',
        'confirm_order': 'Konfirmo Porosinë',
        'back_to_cart': 'Kthehu te Shporta',

        // Auth Pages
        'login_title': 'Hyrje në Llogari',
        'login_subtitle': 'Hyni për të menaxhuar porositë dhe shportën tuaj',
        'password': 'Fjalëkalimi',
        'remember_me': 'Më mbaj mend',
        'forgot_password': 'Harruat fjalëkalimin?',
        'no_account': 'Nuk keni llogari?',
        'register_now': 'Regjistrohu tani',
        'register_title': 'Krijo Llogari',
        'register_subtitle': 'Regjistrohu për të blerë produkte autentike shqiptare',
        'full_name_placeholder': 'Emri Mbiemri',
        'confirm_password': 'Konfirmo fjalëkalimin',
        'terms_accept': 'Prano kushtet e përdorimit',
        'have_account': 'Keni llogari?',
        'login_now': 'Hyni tani',

        // Contact Page
        'contact_title': 'Kontakt',
        'contact_subtitle': 'Jemi këtu për t\'ju ndihmuar. Na kontaktoni për çdo pyetje',
        'contact_info_title': 'Informacionet e Kontaktit',
        'address_label': 'Adresa',
        'phone_label': 'Telefon',
        'email_label': 'Email',
        'hours_label': 'Orari i Punës',
        'send_message': 'Dërgo Mesazhin',
        'message_sent': 'Mesazhi u dërgua me sukses! Do t\'ju përgjigjemi së shpejti.',
        'subject': 'Subjekti',
        'message': 'Mesazhi',

        // About Page
        'about_title': 'Rreth Nesh',
        'about_subtitle': 'Misioni ynë për të promovuar trashëgiminë kulturore shqiptare',
        'our_story': 'Historia Jonë',
        'our_mission': 'Misioni',
        'our_vision': 'Vizioni',
        'our_values': 'Vlerat Tona',

        // Buttons
        'save_changes': 'Ruaj Ndryshimet',
        'cancel': 'Anulo',
        'close': 'Mbylle'
    },
    en: {
        // Header
        'login': 'Login',
        'home': 'Home',
        'souvenirs': 'Products',
        'artisans': 'Artisans',
        'about': 'About Us',
        'contact': 'Contact',
        'search_placeholder': 'Search products...',

        // Hero Section
        'hero_title': 'Discover Authentic Albania',
        'hero_subtitle': 'Artisan Products and Unforgettable Experiences',
        'explore_collection': 'Explore Collection',

        // Categories
        'featured_categories': 'Featured Categories',
        'artisan_souvenirs': 'Artisan Souvenirs',
        'artisan_souvenirs_desc': 'Unique handmade pieces by Albanian master craftsmen',
        'authentic_products': 'Authentic Products',
        'authentic_products_desc': 'Artisan crafts, traditional clothing and filigree jewelry',
        'view_products': 'View Products',
        'view_packages': 'View Packages',

        // Curator / Premium Collection
        'curator_selection': 'Premium Collection',
        'curator_selection_desc': 'The most exclusive products specially selected for you',

        // Artisan Stories
        'artisan_stories': "Artisans' Stories",
        'read_more': 'Read more',
        'read_less': 'Show less',

        // Newsletter
        'newsletter_title': 'Subscribe to Newsletter',
        'newsletter_desc': 'Get 10% off your first order',
        'subscribe': 'Subscribe',
        'your_email': 'Your email',

        // Footer
        'quick_links': 'Quick Links',
        'about_us': 'About Us',
        'contact_us': 'Contact Us',
        'shipping_info': 'Shipping Info',
        'returns_policy': 'Returns Policy',
        'contact_info': 'Contact Info',
        'follow_us': 'Follow Us',
        'footer_description': 'Promoting Albanian cultural heritage through authentic products and unforgettable travel experiences.',
        'all_rights': 'All rights reserved',

        // Products Page
        'all_products': 'All Products',
        'all_products_desc': 'Discover our collection of authentic Albanian products',
        'filter_category': 'Categories',
        'filter_sort': 'Sort by',
        'sort_default': 'Default',
        'sort_price_low': 'Price: Low to High',
        'sort_price_high': 'Price: High to Low',
        'sort_name_asc': 'Name: A-Z',
        'sort_name_desc': 'Name: Z-A',
        'filter_premium': 'Status',
        'all_items': 'All',
        'premium_only': 'Premium Only',
        'standard_only': 'Standard Only',
        'add_to_cart': 'Add to Cart',
        'quick_view': 'Quick View',
        'no_products': 'No products found',
        'reset_filters': 'Reset filters',
        'products_found': 'products found',
        'product_found': 'product found',

        // Cart Page
        'cart_title': 'Shopping Cart',
        'cart_empty': 'Your cart is empty',
        'cart_subtotal': 'Subtotal',
        'cart_shipping': 'Shipping',
        'cart_total': 'Total',
        'free_shipping': 'Free',
        'checkout': 'Proceed to Checkout',
        'continue_shopping': 'Continue Shopping',
        'remove': 'Remove',

        // Checkout Page
        'checkout_title': 'Checkout',
        'checkout_subtitle': 'Fill in your details to complete your order',
        'personal_info': 'Personal Information',
        'full_name': 'Full Name',
        'email': 'Email',
        'phone': 'Phone Number',
        'shipping_address': 'Shipping Address',
        'address': 'Address',
        'city': 'City',
        'zip_code': 'Zip Code',
        'notes': 'Additional Notes',
        'payment_method': 'Payment Method',
        'card_payment': 'Credit/Debit Card',
        'paypal': 'PayPal',
        'bank_transfer': 'Bank Transfer',
        'cash_on_delivery': 'Cash on Delivery',
        'order_summary': 'Order Summary',
        'confirm_order': 'Confirm Order',
        'back_to_cart': 'Back to Cart',

        // Auth Pages
        'login_title': 'Login to Your Account',
        'login_subtitle': 'Login to manage your orders and cart',
        'password': 'Password',
        'remember_me': 'Remember me',
        'forgot_password': 'Forgot password?',
        'no_account': "Don't have an account?",
        'register_now': 'Register now',
        'register_title': 'Create Account',
        'register_subtitle': 'Sign up to buy authentic Albanian products',
        'full_name_placeholder': 'Full Name',
        'confirm_password': 'Confirm Password',
        'terms_accept': 'Accept terms and conditions',
        'have_account': 'Already have an account?',
        'login_now': 'Login now',

        // Contact Page
        'contact_title': 'Contact',
        'contact_subtitle': "We're here to help. Contact us for any questions",
        'contact_info_title': 'Contact Information',
        'address_label': 'Address',
        'phone_label': 'Phone',
        'email_label': 'Email',
        'hours_label': 'Working Hours',
        'send_message': 'Send Message',
        'message_sent': 'Message sent successfully! We will get back to you soon.',
        'subject': 'Subject',
        'message': 'Message',

        // About Page
        'about_title': 'About Us',
        'about_subtitle': 'Our mission to promote Albanian cultural heritage',
        'our_story': 'Our Story',
        'our_mission': 'Our Mission',
        'our_vision': 'Our Vision',
        'our_values': 'Our Values',

        // Buttons
        'save_changes': 'Save Changes',
        'cancel': 'Cancel',
        'close': 'Close'
    }
};

// Initialize Language Switcher
function initLanguage() {
    const langBtns = document.querySelectorAll('.lang-btn');

    langBtns.forEach(btn => {
        if (btn.dataset.lang === currentLanguage) {
            btn.classList.add('active');
        }

        btn.addEventListener('click', function () {
            const newLang = this.dataset.lang;
            setLanguage(newLang);
        });
    });

    updateAllPageTexts();
}

// Set Language
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });

    updateAllPageTexts();
}

// Update All Text on Page
function updateAllPageTexts() {
    // Update elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    const t = translations[currentLanguage];

    elements.forEach(el => {
        const key = el.dataset.i18n;
        if (t && t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.placeholder !== undefined) {
                    el.placeholder = t[key];
                } else {
                    el.value = t[key];
                }
            } else if (el.tagName === 'BUTTON' && el.querySelector('span')) {
                const span = el.querySelector('span');
                if (span && span.dataset.i18n === undefined) {
                    span.textContent = t[key];
                } else {
                    el.innerHTML = `<i class="${el.querySelector('i')?.className || ''}"></i> <span>${t[key]}</span>`;
                }
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Update placeholders for search inputs
    const searchInputs = document.querySelectorAll('.search-bar input');
    searchInputs.forEach(input => {
        if (currentLanguage === 'sq') {
            input.placeholder = 'Kërko produkte...';
        } else {
            input.placeholder = 'Search products...';
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage === 'sq' ? 'sq' : 'en';
}

// Get Translation
function getTranslation(key) {
    const t = translations[currentLanguage];
    return t && t[key] ? t[key] : key;
}

// Export for global use
window.initLanguage = initLanguage;
window.setLanguage = setLanguage;
window.getTranslation = getTranslation;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
} else {
    initLanguage();
}