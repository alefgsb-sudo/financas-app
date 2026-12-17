import { formatarMoeda, formatarData } from '../utils/formatar';

export default function ListaTransacoes({ transacoes, onRemover }) {
  if (transacoes.length === 0) {
    return <p className="vazio">Nenhuma transação ainda.</p>;
  }

  return (
    <ul className="lista">
      {transacoes.map((t) => (
        <li key={t.id}>
          <div className="info">
            <strong>{t.descricao}</strong>
            <small>
              {formatarData(t.data)} · {t.categoria ?? 'Sem categoria'}
            </small>
          </div>
          <span className={t.tipo}>
            {t.tipo === 'despesa' ? '−' : '+'} {formatarMoeda(t.valor)}
          </span>
          <button onClick={() => onRemover(t.id)} aria-label="Apagar">
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}