<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../config/database.php';
require_once '../includes/functions.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$session_id = session_id();

switch($method) {
    case 'GET':
        if(isset($_GET['count'])) {
            // Get cart count
            $query = "SELECT SUM(quantity) as total FROM cart WHERE session_id = :session_id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':session_id', $session_id);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            sendJsonResponse(['count' => $result['total'] ? (int)$result['total'] : 0]);
        } else {
            // Get cart items
            $query = "SELECT c.*, p.name_sq, p.name_en, p.price_all, p.price_eur, p.images 
                      FROM cart c
                      LEFT JOIN products p ON c.product_id = p.id
                      WHERE c.session_id = :session_id AND c.product_type = 'product'";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':session_id', $session_id);
            $stmt->execute();
            $cart = $stmt->fetchAll(PDO::FETCH_ASSOC);
            sendJsonResponse($cart);
        }
        break;
        
    case 'POST':
        $data = getPostData();
        $product_id = $data['product_id'];
        $quantity = isset($data['quantity']) ? $data['quantity'] : 1;
        $product_type = isset($data['product_type']) ? $data['product_type'] : 'product';
        
        // Check if product already in cart
        $query = "SELECT id, quantity FROM cart WHERE session_id = :session_id AND product_id = :product_id AND product_type = :product_type";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':session_id', $session_id);
        $stmt->bindParam(':product_id', $product_id);
        $stmt->bindParam(':product_type', $product_type);
        $stmt->execute();
        
        if($stmt->rowCount() > 0) {
            $existing = $stmt->fetch(PDO::FETCH_ASSOC);
            $new_quantity = $existing['quantity'] + $quantity;
            $query = "UPDATE cart SET quantity = :quantity WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':quantity', $new_quantity);
            $stmt->bindParam(':id', $existing['id']);
        } else {
            $query = "INSERT INTO cart (session_id, product_id, product_type, quantity) 
                      VALUES (:session_id, :product_id, :product_type, :quantity)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':session_id', $session_id);
            $stmt->bindParam(':product_id', $product_id);
            $stmt->bindParam(':product_type', $product_type);
            $stmt->bindParam(':quantity', $quantity);
        }
        
        if($stmt->execute()) {
            sendJsonResponse(['success' => true, 'message' => 'Product added to cart']);
        } else {
            sendJsonResponse(['success' => false, 'error' => 'Failed to add to cart'], 500);
        }
        break;
        
    case 'PUT':
        $data = getPostData();
        $product_id = $data['product_id'];
        $quantity = $data['quantity'];
        
        if($quantity <= 0) {
            // Delete if quantity is 0
            $query = "DELETE FROM cart WHERE session_id = :session_id AND product_id = :product_id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':session_id', $session_id);
            $stmt->bindParam(':product_id', $product_id);
        } else {
            $query = "UPDATE cart SET quantity = :quantity WHERE session_id = :session_id AND product_id = :product_id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':quantity', $quantity);
            $stmt->bindParam(':session_id', $session_id);
            $stmt->bindParam(':product_id', $product_id);
        }
        
        if($stmt->execute()) {
            sendJsonResponse(['success' => true]);
        } else {
            sendJsonResponse(['success' => false], 500);
        }
        break;
        
    case 'DELETE':
        $product_id = isset($_GET['product_id']) ? $_GET['product_id'] : null;
        if(!$product_id) {
            sendJsonResponse(['error' => 'Product ID required'], 400);
        }
        
        $query = "DELETE FROM cart WHERE session_id = :session_id AND product_id = :product_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':session_id', $session_id);
        $stmt->bindParam(':product_id', $product_id);
        
        if($stmt->execute()) {
            sendJsonResponse(['success' => true]);
        } else {
            sendJsonResponse(['success' => false], 500);
        }
        break;
        
    default:
        sendJsonResponse(['error' => 'Method not allowed'], 405);
        break;
}
?>