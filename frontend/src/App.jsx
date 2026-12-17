import { useState } from 'react';
import Resumo from './components/Resumo';
import FormularioTransacao from './components/FormularioTransacao';
import ListaTransacoes from './components/ListaTransacoes';

const categoriasExemplo = [
  { id: 1, nome: 'Salário' },
  { id: 2, nome: 'Alimentação' },
  { id: 3, nome: 'Transporte' },
  { id: 4, nome: 'Lazer' },
];

const transacoesExemplo = [
  { id: 1, descricao: 'Salário', valor: 3000, tipo: 'receita', data: '2026-12-05', categoria: 'Salário' },
  { id: 2, descricao: 'Mercado', valor: 250, tipo: 'despesa', data: '2026-12-08', categoria: 'Alimentação' },
];

export default function App() {
  const [categorias] = useState(categoriasExemplo);
  const [transacoes, setTransacoes] = useState(transacoesExemplo);

  function adicionar(dados) {
    const categoria = categorias.find((c) => c.id === dados.categoriaId);
    const nova = {
      ...dados,
      id: Date.now(),
      categoria: categoria ? categoria.nome : null,
    };
    setTransacoes([nova, ...transacoes]);
  }

  function remover(id) {
    setTransacoes(transacoes.filter((t) => t.id !== id));
  }

  const receitas = transacoes
    .filter((t) => t.tipo === 'receita')
    .reduce((soma, t) => soma + t.valor, 0);

  const despesas = transacoes
    .filter((t) => t.tipo === 'despesa')
    .reduce((soma, t) => soma + t.valor, 0);

  return (
    <main className="container">
      <h1>Minhas Finanças</h1>
      <Resumo receitas={receitas} despesas={despesas} saldo={receitas - despesas} />
      <FormularioTransacao categorias={categorias} onAdicionar={adicionar} />
      <ListaTransacoes transacoes={transacoes} onRemover={remover} />
    </main>
  );
}