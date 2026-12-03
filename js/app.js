import { auth, onAuthStateChanged, signOut } from './firebase.js';

let usuarioLogado = null;
let ehAdmin = false;
let todasAsOrdens = [];
let statusFiltroAtual = 'Todos';

// Verifica se o usuário está logado no Firebase
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = 'index.html';
    return;
  }

  usuarioLogado = user;
  document.getElementById('user-email').textContent = user.email;
  carregarOrdens();
});

// Botão Sair
document.getElementById('btn-sair').addEventListener('click', async () => {
  await signOut(auth);
  window.location.href = 'index.html';
});

// Busca as OS no PHP via AJAX (GET)
async function carregarOrdens() {
  try {
    const resposta = await fetch(`api/listar.php?email=${encodeURIComponent(usuarioLogado.email)}`);
    const dados = await resposta.json();

    ehAdmin = dados.ehAdmin;
    todasAsOrdens = dados.ordens || [];

    ajustarInterfacePorPerfil();
    renderizarTabela();
  } catch (erro) {
    console.error('Erro ao carregar OS:', erro);
  }
}

// Mostra ou esconde o formulário e botões de edição conforme o perfil
function ajustarInterfacePorPerfil() {
  const secCadastro = document.getElementById('sec-cadastro');
  const badge = document.getElementById('badge-perfil');
  const colAcoesHeader = document.getElementById('th-acoes');

  if (ehAdmin) {
    secCadastro.style.display = 'block';
    colAcoesHeader.style.display = '';
    badge.textContent = 'Admin';
    badge.className = 'badge-admin';
  } else {
    secCadastro.style.display = 'none';
    colAcoesHeader.style.display = 'none';
    badge.textContent = 'Cliente';
    badge.className = 'badge-cliente';
  }
}

// Salvar nova OS (POST via fetch)
document.getElementById('form-os').addEventListener('submit', async (e) => {
  e.preventDefault();

  const novaOS = {
    admin_email: usuarioLogado.email,
    cliente: document.getElementById('cliente').value.trim(),
    email_cliente: document.getElementById('email_cliente').value.trim(),
    equipamento: document.getElementById('equipamento').value.trim(),
    valor: parseFloat(document.getElementById('valor').value),
    servico: document.getElementById('servico').value.trim(),
    status: document.getElementById('status').value
  };

  try {
    const resposta = await fetch('api/salvar.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novaOS)
    });

    if (resposta.ok) {
      e.target.reset();
      await carregarOrdens();
    }
  } catch (erro) {
    alert('Erro ao salvar OS.');
  }
});

// Mudar status rápido (cicla entre os 4 status ou abre escolha)
window.alterarStatus = async function(id, statusAtual) {
  const ordemStatus = ['Aguardando na fila', 'Na bancada', 'Aguardando peça', 'Pronto'];
  const proximoIndex = (ordemStatus.indexOf(statusAtual) + 1) % ordemStatus.length;
  const novoStatus = ordemStatus[proximoIndex];

  await fetch('api/salvar.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      admin_email: usuarioLogado.email,
      id: id,
      status: novoStatus
    })
  });

  await carregarOrdens();
};

// Excluir OS
window.excluirOS = async function(id) {
  if (!confirm('Tem certeza que deseja excluir esta Ordem de Serviço?')) return;

  await fetch('api/excluir.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      admin_email: usuarioLogado.email,
      id: id
    })
  });

  await carregarOrdens();
};

// Filtro por botões de status
window.selecionarStatus = function(status, botaoClicado) {
  statusFiltroAtual = status;
  document.querySelectorAll('.filter-chip').forEach(btn => btn.classList.remove('active'));
  botaoClicado.classList.add('active');
  renderizarTabela();
};

// Filtro por texto na barra de busca
document.getElementById('busca').addEventListener('keyup', renderizarTabela);

function obterClasseStatus(status) {
  if (status === 'Na bancada') return 'status-bancada';
  if (status === 'Aguardando peça') return 'status-peca';
  if (status === 'Pronto') return 'status-pronto';
  return 'status-fila';
}

function renderizarTabela() {
  const tbody = document.getElementById('tabela-os');
  const termo = document.getElementById('busca').value.toLowerCase();

  const filtradas = todasAsOrdens.filter(os => {
    const textoLinha = `${os.cliente} ${os.email_cliente} ${os.equipamento} ${os.servico}`.toLowerCase();
    const bateTexto = textoLinha.includes(termo);
    const bateStatus = statusFiltroAtual === 'Todos' || os.status === statusFiltroAtual;
    return bateTexto && bateStatus;
  });

  if (filtradas.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${ehAdmin ? 7 : 6}" style="text-align:center; color: var(--muted);">Nenhuma ordem de serviço encontrada.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtradas.map(os => {
    const valorFormatado = Number(os.valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const classeStatus = obterClasseStatus(os.status);

    const colAcoes = ehAdmin ? `
      <td class="col-acoes">
        <button class="btn-sm" onclick="alterarStatus(${os.id}, '${os.status}')" title="Avançar status">Status</button>
        <button class="btn-sm btn-del" onclick="excluirOS(${os.id})">Excluir</button>
      </td>
    ` : '';

    return `
      <tr>
        <td>#${String(os.id).padStart(2, '0')}</td>
        <td>${os.cliente}<br><small class="muted">${os.email_cliente}</small></td>
        <td>${os.equipamento}</td>
        <td>${os.servico}</td>
        <td>${valorFormatado}</td>
        <td><span class="status ${classeStatus}">${os.status}</span></td>
        ${colAcoes}
      </tr>
    `;
  }).join('');
}