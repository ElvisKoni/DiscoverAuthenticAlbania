<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../config/database.php';
require_once '../models/Product.php';
require_once '../includes/functions.php';

$database = new Database();
$db = $database->getConnection();
$product = new Product($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $result = $product->getById($_GET['id']);
            if($result) {
                sendJsonResponse($result);
            } else {
                sendJsonResponse(['error' => 'Product not found'], 404);
            }
        } elseif(isset($_GET['category'])) {
            $result = $product->getByCategory($_GET['category']);
            sendJsonResponse($result);
        } elseif(isset($_GET['featured'])) {
            $result = $product->getFeatured();
            sendJsonResponse($result);
        } else {
            $result = $product->getAll();
            sendJsonResponse($result);
        }
        break;
        
    case 'POST':
        if(!isAdmin()) {
            sendJsonResponse(['error' => 'Unauthorized'], 403);
        }
        $data = getPostData();
        $result = $product->create($data);
        sendJsonResponse($result);
        break;
        
    case 'PUT':
        if(!isAdmin()) {
            sendJsonResponse(['error' => 'Unauthorized'], 403);
        }
        $data = getPostData();
        $id = isset($_GET['id']) ? $_GET['id'] : null;
        if(!$id) {
            sendJsonResponse(['error' => 'Product ID required'], 400);
        }
        $result = $product->update($id, $data);
        sendJsonResponse($result);
        break;
        
    case 'DELETE':
        if(!isAdmin()) {
            sendJsonResponse(['error' => 'Unauthorized'], 403);
        }
        $id = isset($_GET['id']) ? $_GET['id'] : null;
        if(!$id) {
            sendJsonResponse(['error' => 'Product ID required'], 400);
        }
        $result = $product->delete($id);
        sendJsonResponse($result);
        break;
        
    default:
        sendJsonResponse(['error' => 'Method not allowed'], 405);
        break;
}
?>