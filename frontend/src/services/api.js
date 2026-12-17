const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const CHAVE_TOKEN = 'financas_token';

let aoExpirar = () => {};
export const definirAoExpirar = (fn) => {
  aoExpirar = fn;
};

export const obterToken = () => localStorage.getItem(CHAVE_TOKEN);
export const salvarToken = (token) => localStorage.setItem(CHAVE_TOKEN, token);
export const limparToken = () => localStorage.removeItem(CHAVE_TOKEN);

async function requisitar(caminho, opcoes = {}) {
  const token = obterToken();

  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (resposta.status === 401 && token) {
    limparToken();
    aoExpirar();
    throw new Error('Sessão expirada. Entre novamente.');
  }

  if (resposta.status === 204) return null;

  const corpo = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    const mensagem = corpo?.erro ?? corpo?.erros?.join(', ') ?? 'Erro na requisição';
    throw new Error(mensagem);
  }

  return corpo;
}

export const cadastrar = (nome, email, senha) =>
  requisitar('/auth/cadastro', { method: 'POST', body: JSON.stringify({ nome, email, senha }) });

export const entrar = (email, senha) =>
  requisitar('/auth/login', { method: 'POST', body: JSON.stringify({ email, senha }) });

export const obterUsuario = () => requisitar('/auth/eu');

export const listarCategorias = () => requisitar('/categorias');
export const listarTransacoes = (mes) => requisitar(`/transacoes?mes=${mes}`);
export const obterResumo = (mes) => requisitar(`/resumo?mes=${mes}`);

export const criarTransacao = (dados) =>
  requisitar('/transacoes', { method: 'POST', body: JSON.stringify(dados) });

export const removerTransacao = (id) =>
  requisitar(`/transacoes/${id}`, { method: 'DELETE' });