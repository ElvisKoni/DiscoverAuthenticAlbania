<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../config/database.php';
require_once '../includes/functions.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

if($method !== 'POST') {
    sendJsonResponse(['error' => 'Method not allowed'], 405);
}

$data = getPostData();
$session_id = session_id();

// Start transaction
$db->beginTransaction();

try {
    // Get cart items
    $query = "SELECT c.*, p.price_all, p.price_eur, p.name_sq, p.name_en 
              FROM cart c
              LEFT JOIN products p ON c.product_id = p.id
              WHERE c.session_id = :session_id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':session_id', $session_id);
    $stmt->execute();
    $cart_items = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if(empty($cart_items)) {
        throw new Exception('Cart is empty');
    }
    
    // Calculate totals
    $total_all = 0;
    $total_eur = 0;
    foreach($cart_items as $item) {
        $total_all += $item['price_all'] * $item['quantity'];
        $total_eur += $item['price_eur'] * $item['quantity'];
    }
    
    // Create order
    $order_number = generateOrderNumber();
    $query = "INSERT INTO orders (user_id, order_number, total_amount_all, total_amount_eur, 
              shipping_address, payment_method, status, payment_status)
              VALUES (:user_id, :order_number, :total_all, :total_eur, 
              :shipping_address, :payment_method, 'pending', 'pending')";
    
    $stmt = $db->prepare($query);
    $user_id = getCurrentUserId();
    $stmt->bindParam(':user_id', $user_id);
    $stmt->bindParam(':order_number', $order_number);
    $stmt->bindParam(':total_all', $total_all);
    $stmt->bindParam(':total_eur', $total_eur);
    $stmt->bindParam(':shipping_address', $data['shipping_address']);
    $stmt->bindParam(':payment_method', $data['payment_method']);
    $stmt->execute();
    
    $order_id = $db->lastInsertId();
    
    // Create order items
    foreach($cart_items as $item) {
        $query = "INSERT INTO order_items (order_id, product_id, product_type, quantity, price_all, price_eur)
                  VALUES (:order_id, :product_id, :product_type, :quantity, :price_all, :price_eur)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':order_id', $order_id);
        $stmt->bindParam(':product_id', $item['product_id']);
        $stmt->bindParam(':product_type', $item['product_type']);
        $stmt->bindParam(':quantity', $item['quantity']);
        $stmt->bindParam(':price_all', $item['price_all']);
        $stmt->bindParam(':price_eur', $item['price_eur']);
        $stmt->execute();
        
        // Update product stock
        if($item['product_type'] === 'product') {
            $query = "UPDATE products SET stock = stock - :quantity WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':quantity', $item['quantity']);
            $stmt->bindParam(':id', $item['product_id']);
            $stmt->execute();
        }
    }
    
    // Clear cart
    $query = "DELETE FROM cart WHERE session_id = :session_id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':session_id', $session_id);
    $stmt->execute();
    
    $db->commit();
    
    sendJsonResponse([
        'success' => true,
        'order_id' => $order_id,
        'order_number' => $order_number,
        'total' => $total_all
    ]);
    
} catch(Exception $e) {
    $db->rollBack();
    sendJsonResponse(['success' => false, 'error' => $e->getMessage()], 500);
}
?>