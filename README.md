# NEXORA OS

Sistema web para controle e acompanhamento de Ordens de Serviço (OS) voltado para assistência técnica e manutenção de computadores.

A aplicação separa a visão do técnico (administrador) da visão do cliente: o técnico cadastra, atualiza o status e exclui ordens de serviço, enquanto o cliente acessa com a própria conta Google para acompanhar em tempo real o andamento dos seus equipamentos.

🔗 **Acesse online:** [tiaozin.freehosting.dev](https://tiaozin.freehosting.dev)

---

## Funcionalidades

- **Autenticação com Google:** Login rápido sem senha utilizando Firebase Authentication (`GoogleAuthProvider`).
- **Controle de acesso por perfil:**
  - **Admin:** Cadastra novas ordens de serviço, avança o status na bancada, exclui registros e visualiza todos os atendimentos.
  - **Cliente:** Visualiza exclusivamente as ordens de serviço vinculadas ao próprio endereço de Gmail.
- **Filtros em tempo real:** Busca instantânea por nome do cliente, e-mail, equipamento ou serviço, além de filtro rápido por status (`Aguardando na fila`, `Na bancada`, `Aguardando peça` e `Pronto`).
- **Atualização sem recarregar a página:** Comunicação assíncrona entre front-end e API PHP utilizando `Fetch API` (JSON).
- **Banco de dados autocriável:** O backend em PHP cria automaticamente o arquivo `banco.sqlite` e a tabela `ORDENS_SERVICO` na primeira execução.

---

## Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3 e JavaScript (ES Modules + Fetch API)
- **Autenticação:** Firebase Authentication (SDK Modular v11)
- **Back-end:** PHP 8+ com PDO
- **Banco de Dados:** SQLite
- **Hospedagem:** InfinityFree

---

## Estrutura do Projeto

```text
NEXORA-OS/
├── api/
│   ├── .htaccess        # Bloqueia acesso direto ao arquivo banco.sqlite via URL
│   ├── conexao.php      # Conexão PDO com SQLite e criação automática da tabela
│   ├── listar.php       # Lista todas as OS (admin) ou filtra por e-mail (cliente)
│   ├── salvar.php       # Insere nova OS ou atualiza o status de uma existente
│   └── excluir.php      # Remove uma OS pelo ID
├── css/
│   └── style.css        # Estilização dark mode responsiva
├── js/
│   ├── firebase.js      # Configuração e exportação do Firebase Auth
│   └── app.js           # Regras de interface, filtros e consumo da API
├── index.html           # Tela de login com Google
└── painel.html          # Painel principal de gerenciamento e consulta
