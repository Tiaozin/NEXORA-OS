<?php
header('Content-Type: application/json; charset=utf-8');

try {
    $caminhoBanco = __DIR__ . '/banco.sqlite';
    $pdo = new PDO("sqlite:" . $caminhoBanco);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    $sql = "CREATE TABLE IF NOT EXISTS ORDENS_SERVICO (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente TEXT NOT NULL,
        email_cliente TEXT NOT NULL,
        equipamento TEXT NOT NULL,
        servico TEXT NOT NULL,
        valor REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'Aguardando na fila',
        data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )";

    $pdo->exec($sql);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['erro' => 'Erro ao conectar no SQLite: ' . $e->getMessage()]);
    exit;
}