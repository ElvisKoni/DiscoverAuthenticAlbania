-- Database: albanian_tourism_ecommerce
CREATE DATABASE IF NOT EXISTS albanian_tourism_ecommerce;
USE albanian_tourism_ecommerce;

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    role ENUM('admin', 'client') DEFAULT 'client',
    preferred_language ENUM('sq', 'en') DEFAULT 'sq',
    preferred_currency ENUM('ALL', 'EUR') DEFAULT 'ALL',
    loyalty_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Artisans table
CREATE TABLE artisans (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    location VARCHAR(150),
    specialty VARCHAR(100),
    story TEXT,
    video_url VARCHAR(255),
    image_url VARCHAR(255),
    years_experience INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name_sq VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name_sq VARCHAR(200) NOT NULL,
    name_en VARCHAR(200) NOT NULL,
    description_sq TEXT,
    description_en TEXT,
    price_all DECIMAL(10, 2) NOT NULL,
    price_eur DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    category_id INT,
    artisan_id INT,
    images JSON,
    is_featured BOOLEAN DEFAULT FALSE,
    is_premium BOOLEAN DEFAULT FALSE,
    views INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (artisan_id) REFERENCES artisans(id) ON DELETE SET NULL
);

-- Tour packages table
CREATE TABLE tour_packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title_sq VARCHAR(200) NOT NULL,
    title_en VARCHAR(200) NOT NULL,
    description_sq TEXT,
    description_en TEXT,
    itinerary_sq TEXT,
    itinerary_en TEXT,
    duration_days INT NOT NULL,
    duration_text VARCHAR(50),
    location VARCHAR(200),
    price_all DECIMAL(10, 2) NOT NULL,
    price_eur DECIMAL(10, 2) NOT NULL,
    max_people INT,
    available_dates JSON,
    images JSON,
    includes JSON,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount_all DECIMAL(10, 2),
    total_amount_eur DECIMAL(10, 2),
    currency_used ENUM('ALL', 'EUR') DEFAULT 'ALL',
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address TEXT,
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Order items table
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    product_type ENUM('product', 'tour') DEFAULT 'product',
    quantity INT NOT NULL,
    price_all DECIMAL(10, 2),
    price_eur DECIMAL(10, 2),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Cart table
CREATE TABLE cart (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    session_id VARCHAR(100),
    product_id INT,
    product_type ENUM('product', 'tour') DEFAULT 'product',
    quantity INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Reviews table
CREATE TABLE reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    product_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Newsletter subscribers
CREATE TABLE newsletter_subscribers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert categories
INSERT INTO categories (name_sq, name_en, slug) VALUES
('Suvenire Artizanale', 'Artisan Souvenirs', 'artisan-souvenirs'),
('Dekorime', 'Decorations', 'decorations'),
('Veshje Tradicionale', 'Traditional Clothing', 'traditional-clothing'),
('Bizhuteri Filigran', 'Filigree Jewelry', 'filigree-jewelry');

-- Insert artisans
INSERT INTO artisans (name, location, specialty, story, years_experience) VALUES
('Fatmir Gjoka', 'Gjirokastër', 'Gdhendje në Dru', 'Mjeshtër i gdhendjes në dru për më shumë se 30 vjet. Punimet e tij pasqyrojnë arkitekturën osmane të qytetit të gurit.', 30),
('Elena Prifti', 'Krujë', 'Endje Qilimash', 'Endëse e qilimave tradicionale, trashëgimtare e një familjeje artizanësh që nga shekulli XIX.', 25),
('Arben Hoxha', 'Berat', 'Filigran Argjendi', 'Mjeshtër i filigranit, një teknikë e lashtë e punimit të argjendit.', 35);

-- Insert sample products
INSERT INTO products (name_sq, name_en, description_sq, description_en, price_all, price_eur, stock, category_id, artisan_id, is_featured, is_premium) VALUES
('Qilim Tradicional Krujë', 'Traditional Rug Kruja', 'Qilim i punuar me dorë nga mjeshtrit e Krujës. Model tradicional shqiptar.', 'Handmade rug by Kruja masters. Traditional Albanian pattern.', 12500, 115, 12, 1, 2, 1, 1),
('Bizhuteri Filigran Argjendi', 'Silver Filigree Jewelry', 'Bizhuteri e punuar me teknikë filigrani, traditë e vjetër shqiptare.', 'Filigree jewelry, an ancient Albanian tradition.', 8900, 82, 8, 4, 3, 1, 1),
('Gdhendje Druri - Shqiponja', 'Wooden Eagle Carving', 'Gdhendje e shqiponjës dykrenare në dru arre.', 'Double-headed eagle carving in walnut wood.', 4500, 42, 15, 2, 1, 0, 0);

-- Insert admin user (password: admin123 - use password_hash() in PHP)
INSERT INTO users (name, email, password, role) VALUES 
('Administrator', 'admin@albanianauthentic.com', '$2y$10$YourHashedPasswordHere', 'admin');