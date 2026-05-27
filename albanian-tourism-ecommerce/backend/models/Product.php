<?php
class Product {
    private $conn;
    private $table_name = "products";

    public function __construct($db) {
        $this->conn = $db;
    }

    // Get all products
    public function getAll() {
        $query = "SELECT p.*, c.name_sq as category_name, a.name as artisan_name 
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  LEFT JOIN artisans a ON p.artisan_id = a.id
                  ORDER BY p.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        $products = [];
        while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $row['images'] = json_decode($row['images']);
            $products[] = $row;
        }
        
        return $products;
    }

    // Get product by ID
    public function getById($id) {
        $query = "SELECT p.*, c.name_sq as category_name, a.name as artisan_name, a.story as artisan_story
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  LEFT JOIN artisans a ON p.artisan_id = a.id
                  WHERE p.id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        
        $product = $stmt->fetch(PDO::FETCH_ASSOC);
        if($product) {
            $product['images'] = json_decode($product['images']);
        }
        
        return $product;
    }

    // Get products by category
    public function getByCategory($categoryId) {
        $query = "SELECT p.*, c.name_sq as category_name 
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  WHERE p.category_id = :category_id
                  ORDER BY p.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':category_id', $categoryId);
        $stmt->execute();
        
        $products = [];
        while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $row['images'] = json_decode($row['images']);
            $products[] = $row;
        }
        
        return $products;
    }

    // Get featured products
    public function getFeatured() {
        $query = "SELECT p.*, c.name_sq as category_name 
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  WHERE p.is_featured = 1
                  ORDER BY p.created_at DESC
                  LIMIT 6";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        $products = [];
        while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $row['images'] = json_decode($row['images']);
            $products[] = $row;
        }
        
        return $products;
    }

    // Create new product
    public function create($data) {
        $query = "INSERT INTO " . $this->table_name . "
                  SET name_sq=:name_sq, name_en=:name_en, description_sq=:description_sq,
                      description_en=:description_en, price_all=:price_all, price_eur=:price_eur,
                      stock=:stock, category_id=:category_id, artisan_id=:artisan_id,
                      images=:images, is_featured=:is_featured, is_premium=:is_premium";
        
        $stmt = $this->conn->prepare($query);
        
        $images_json = json_encode($data['images']);
        
        $stmt->bindParam(':name_sq', $data['name_sq']);
        $stmt->bindParam(':name_en', $data['name_en']);
        $stmt->bindParam(':description_sq', $data['description_sq']);
        $stmt->bindParam(':description_en', $data['description_en']);
        $stmt->bindParam(':price_all', $data['price_all']);
        $stmt->bindParam(':price_eur', $data['price_eur']);
        $stmt->bindParam(':stock', $data['stock']);
        $stmt->bindParam(':category_id', $data['category_id']);
        $stmt->bindParam(':artisan_id', $data['artisan_id']);
        $stmt->bindParam(':images', $images_json);
        $stmt->bindParam(':is_featured', $data['is_featured']);
        $stmt->bindParam(':is_premium', $data['is_premium']);
        
        if($stmt->execute()) {
            return ['success' => true, 'id' => $this->conn->lastInsertId()];
        }
        
        return ['success' => false, 'error' => $stmt->errorInfo()];
    }

    // Update product
    public function update($id, $data) {
        $query = "UPDATE " . $this->table_name . "
                  SET name_sq=:name_sq, name_en=:name_en, description_sq=:description_sq,
                      description_en=:description_en, price_all=:price_all, price_eur=:price_eur,
                      stock=:stock, category_id=:category_id, artisan_id=:artisan_id,
                      images=:images, is_featured=:is_featured, is_premium=:is_premium
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $images_json = json_encode($data['images']);
        
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':name_sq', $data['name_sq']);
        $stmt->bindParam(':name_en', $data['name_en']);
        $stmt->bindParam(':description_sq', $data['description_sq']);
        $stmt->bindParam(':description_en', $data['description_en']);
        $stmt->bindParam(':price_all', $data['price_all']);
        $stmt->bindParam(':price_eur', $data['price_eur']);
        $stmt->bindParam(':stock', $data['stock']);
        $stmt->bindParam(':category_id', $data['category_id']);
        $stmt->bindParam(':artisan_id', $data['artisan_id']);
        $stmt->bindParam(':images', $images_json);
        $stmt->bindParam(':is_featured', $data['is_featured']);
        $stmt->bindParam(':is_premium', $data['is_premium']);
        
        if($stmt->execute()) {
            return ['success' => true];
        }
        
        return ['success' => false, 'error' => $stmt->errorInfo()];
    }

    // Delete product
    public function delete($id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            return ['success' => true];
        }
        
        return ['success' => false];
    }

    // Update stock
    public function updateStock($id, $quantity) {
        $query = "UPDATE " . $this->table_name . " SET stock = stock - :quantity WHERE id = :id AND stock >= :quantity";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':quantity', $quantity);
        
        return $stmt->execute();
    }
}
?>