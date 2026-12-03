<?php
require_once 'conexao.php';

$ADMIN_EMAIL = 'tsebastiao064@gmail.com'; // ADMIN
$dados = json_decode(file_get_contents('php://input'), true);

if (strtolower($dados['admin_email'] ?? '') !== strtolower($ADMIN_EMAIL)) {
    http_response_code(403);
    echo json_encode(['erro' => 'Acesso negado']);
    exit;
}

// Se veio um ID, atualiza apenas o status
if (!empty($dados['id'])) {
    $stmt = $pdo->prepare("UPDATE ORDENS_SERVICO SET status = :status WHERE id = :id");
    $stmt->execute([
        ':status' => $dados['status'],
        ':id' => $dados['id']
    ]);
    echo json_encode(['sucesso' => true]);
    exit;
}

// Senão, insere uma nova OS
$stmt = $pdo->prepare("INSERT INTO ORDENS_SERVICO (cliente, email_cliente, equipamento, servico, valor, status)
                       VALUES (:cliente, :email_cliente, :equipamento, :servico, :valor, :status)");

$stmt->execute([
    ':cliente'       => $dados['cliente'],
    ':email_cliente' => $dados['email_cliente'],
    ':equipamento'   => $dados['equipamento'],
    ':servico'       => $dados['servico'],
    ':valor'         => $dados['valor'],
    ':status'        => $dados['status'] ?? 'Aguardando na fila'
]);

echo json_encode(['sucesso' => true, 'id' => $pdo->lastInsertId()]);