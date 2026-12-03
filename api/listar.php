<?php
require_once 'conexao.php';

$ADMIN_EMAIL = 'tsebastiao064@gmail.com'; // ADMIN
$email = trim($_GET['email'] ?? '');

if (empty($email)) {
    http_response_code(400);
    echo json_encode(['erro' => 'E-mail não informado']);
    exit;
}

if (strtolower($email) === strtolower($ADMIN_EMAIL)) {
    $stmt = $pdo->query("SELECT * FROM ORDENS_SERVICO ORDER BY id DESC");
    $ehAdmin = true;
} else {
    $stmt = $pdo->prepare("SELECT * FROM ORDENS_SERVICO WHERE LOWER(email_cliente) = LOWER(:email) ORDER BY id DESC");
    $stmt->execute([':email' => $email]);
    $ehAdmin = false;
}

echo json_encode([
    'ehAdmin' => $ehAdmin,
    'ordens' => $stmt->fetchAll()
]);