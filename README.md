# NEXORA OS

![PHP](https://img.shields.io/badge/PHP-8%2B-777BB4?style=flat-square&logo=php&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-PDO-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Sistema web de gerenciamento de **Ordens de Serviço (OS)** feito para assistência técnica de computadores.

A ideia é simples: o técnico entra com a conta de administrador para lançar serviços, atualizar o andamento na bancada e gerenciar valores; o cliente entra com o próprio Gmail e acompanha em tempo real só os equipamentos dele.

**Aplicação no ar:** [tiaozin.freehosting.dev](https://tiaozin.freehosting.dev)

---

## Capturas de Tela

### Tela de Acesso (Login com Google)
![Tela de Login](img/login.png)

### Painéis por Perfil

| Visão do Técnico (Admin) | Visão do Cliente |
| :---: | :---: |
| ![Painel Admin](img/painel-admin.png) | ![Painel Cliente](img/painel-cliente.png) |

---

## Como funciona na prática

1. **Login sem senha:** O usuário clica em *Entrar com Google* e autentica via Firebase Authentication (`GoogleAuthProvider`).
2. **Separação automática de perfil:** O front-end envia o e-mail logado via `Fetch API` para a API em PHP (`api/listar.php`).
   - **Visão Admin:** Libera o formulário de cadastro, botões de avanço rápido de status (`Aguardando na fila` → `Na bancada` → `Aguardando peça` → `Pronto`), exclusão e listagem completa.
   - **Visão Cliente:** Oculta os controles administrativos e filtra no banco apenas as ordens vinculadas ao Gmail daquele cliente.
3. **Zero configuração de banco:** Na primeira requisição, o `api/conexao.php` cria sozinho o arquivo `banco.sqlite` e monta a tabela `ORDENS_SERVICO` via PDO.

---

## Principais Recursos

- **Autenticação OAuth:** Login integrado com Google via Firebase SDK Modular (v11).
- **SPA leve (sem reload):** Toda criação, atualização de status e exclusão acontece via requisições assíncronas (`POST`/`GET` em JSON).
- **Busca e filtros instantâneos:** Filtro combinado por texto (cliente, e-mail, equipamento ou serviço) e por status direto no front-end.
- **Proteção do arquivo de banco:** Regra em `api/.htaccess` bloqueando download direto do `banco.sqlite` pela URL.
- **Interface Dark Mode:** Layout responsivo pensado para uso rápido na bancada ou no celular.

---

## Estrutura do Projeto

```text
NEXORA-OS/
├── api/
│   ├── .htaccess        # Bloqueia acesso externo ao banco.sqlite
│   ├── conexao.php      # Conexão PDO com SQLite e auto-criação da tabela
│   ├── listar.php       # Retorna todas as OS (admin) ou filtra por e-mail (cliente)
│   ├── salvar.php       # Cadastra nova OS ou avança o status de uma existente
│   └── excluir.php      # Remove uma OS pelo ID
├── css/
│   └── style.css        # Tema escuro, badges de status e responsividade
├── img/
│   ├── login.png        # Print da tela de autenticação
│   ├── painel-admin.png # Print da visão do administrador
│   └── painel-cliente.png # Print da visão do cliente
├── js/
│   ├── firebase.js      # Inicialização do Firebase e exportação do Auth
│   └── app.js           # Controle de sessão, renderização da tabela e filtros
├── index.html           # Tela de login com Google
└── painel.html          # Painel principal (Admin e Cliente)
