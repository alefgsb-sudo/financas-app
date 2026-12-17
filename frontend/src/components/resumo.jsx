import { formatarMoeda } from '../utils/formatar';

export default function Resumo({ receitas, despesas, saldo }) {
  return (
    <section className="resumo">
      <div className="card">
        <span>Receitas</span>
        <strong className="receita">{formatarMoeda(receitas)}</strong>
      </div>
      <div className="card">
        <span>Despesas</span>
        <strong className="despesa">{formatarMoeda(despesas)}</strong>
      </div>
      <div className="card">
        <span>Saldo</span>
        <strong className={saldo >= 0 ? 'receita' : 'despesa'}>
          {formatarMoeda(saldo)}
        </strong>
      </div>
    </section>
  );
}