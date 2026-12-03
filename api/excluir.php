<?php
require_once 'conexao.php';

$ADMIN_EMAIL = 'tsebastiao064@gmail.com'; // ADMIN
$dados = json_decode(file_get_contents('php://input'), true);

if (strtolower($dados['admin_email'] ?? '') !== strtolower($ADMIN_EMAIL)) {
    http_response_code(403);
    echo json_encode(['erro' => 'Acesso negado']);
    exit;
}

$stmt = $pdo->prepare("DELETE FROM ORDENS_SERVICO WHERE id = :id");
$stmt->execute([':id' => $dados['id']]);

echo json_encode(['sucesso' => true]);