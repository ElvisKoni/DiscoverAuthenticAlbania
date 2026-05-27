<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if ($action === 'register') {
        // REGJISTRIMI
        $name = $data['name'] ?? '';
        $email = $data['email'] ?? '';
        $phone = $data['phone'] ?? '';
        $password = $data['password'] ?? '';
        
        // Validimi
        if (empty($name) || empty($email) || empty($password)) {
            echo json_encode(['success' => false, 'message' => 'Të gjitha fushat e detyrueshme duhet të plotësohen!']);
            exit;
        }
        
        // Kontrollo nëse email ekziston
        $query = "SELECT id FROM users WHERE email = :email";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            echo json_encode(['success' => false, 'message' => 'Ky email është i regjistruar tashmë!']);
            exit;
        }
        
        // Krijo përdoruesin e ri
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        
        $query = "INSERT INTO users (name, email, phone, password) VALUES (:name, :email, :phone, :password)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':phone', $phone);
        $stmt->bindParam(':password', $hashedPassword);
        
        if ($stmt->execute()) {
            $userId = $db->lastInsertId();
            echo json_encode([
                'success' => true, 
                'message' => 'Regjistrimi u krye me sukses!',
                'user' => [
                    'id' => $userId,
                    'name' => $name,
                    'email' => $email,
                    'phone' => $phone
                ]
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Gabim gjatë regjistrimit!']);
        }
        
    } elseif ($action === 'login') {
        // LOGIN
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';
        
        if (empty($email) || empty($password)) {
            echo json_encode(['success' => false, 'message' => 'Ju lutem plotësoni email dhe fjalëkalimin!']);
            exit;
        }
        
        // Kontrollo nëse email ekziston
        $query = "SELECT id, name, email, phone, password FROM users WHERE email = :email";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if ($stmt->rowCount() === 0) {
            echo json_encode(['success' => false, 'message' => 'Ky email nuk është i regjistruar! Ju lutem regjistrohuni fillimisht.']);
            exit;
        }
        
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Verifiko fjalëkalimin
        if (password_verify($password, $user['password'])) {
            unset($user['password']);
            echo json_encode([
                'success' => true,
                'message' => 'Hyrja u krye me sukses!',
                'user' => $user
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Fjalëkalimi është i gabuar!']);
        }
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Metoda e lejuar vetëm POST']);
}
?>