<?php
// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Check if user is logged in
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Check if user is admin
function isAdmin() {
    return isset($_SESSION['user_role']) && $_SESSION['user_role'] === 'admin';
}

// Redirect to URL
function redirect($url) {
    header("Location: $url");
    exit();
}

// Sanitize input data
function sanitize($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

// Get currency symbol
function getCurrencySymbol($currency) {
    return $currency === 'EUR' ? '€' : 'L';
}

// Format price
function formatPrice($price, $currency = 'ALL') {
    $symbol = getCurrencySymbol($currency);
    return $symbol . ' ' . number_format($price, 2);
}

// Generate unique order number
function generateOrderNumber() {
    return 'ORD-' . strtoupper(uniqid());
}

// Send JSON response
function sendJsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit();
}

// Get current user ID
function getCurrentUserId() {
    return isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;
}

// Check if request is AJAX
function isAjaxRequest() {
    return isset($_SERVER['HTTP_X_REQUESTED_WITH']) && 
           strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
}

// Get request method
function getRequestMethod() {
    return $_SERVER['REQUEST_METHOD'];
}

// Get POST data as array
function getPostData() {
    return json_decode(file_get_contents("php://input"), true);
}
?>