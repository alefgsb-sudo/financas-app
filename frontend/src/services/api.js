const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

async function requisitar(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  });

  if (resposta.status === 204) return null;

  const corpo = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    const mensagem = corpo?.erro ?? corpo?.erros?.join(', ') ?? 'Erro na requisição';
    throw new Error(mensagem);
  }

  return corpo;
}

export const listarCategorias = () => requisitar('/categorias');

export const listarTransacoes = (mes) => requisitar(`/transacoes?mes=${mes}`);

export const obterResumo = (mes) => requisitar(`/resumo?mes=${mes}`);

export const criarTransacao = (dados) =>
  requisitar('/transacoes', { method: 'POST', body: JSON.stringify(dados) });

export const removerTransacao = (id) =>
  requisitar(`/transacoes/${id}`, { method: 'DELETE' });