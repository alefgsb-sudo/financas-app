import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Resumo from '../components/Resumo';
import FormularioTransacao from '../components/FormularioTransacao';
import ListaTransacoes from '../components/ListaTransacoes';
import {
  listarCategorias,
  listarTransacoes,
  obterResumo,
  criarTransacao,
  removerTransacao,
} from '../services/api';

const mesAtual = () => new Date().toLocaleDateString('en-CA').slice(0, 7);

export default function Painel() {
  const { usuario, sair } = useAuth();
  const [mes, setMes] = useState(mesAtual());
  const [categorias, setCategorias] = useState([]);
  const [transacoes, setTransacoes] = useState([]);
  const [resumo, setResumo] = useState({ receitas: 0, despesas: 0, saldo: 0 });
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    try {
      const [lista, dadosResumo] = await Promise.all([
        listarTransacoes(mes),
        obterResumo(mes),
      ]);
      setTransacoes(lista);
      setResumo(dadosResumo);
      setErro('');
    } catch (e) {
      setErro(
        e.message === 'Failed to fetch'
          ? 'Não foi possível conectar à API. Ela está rodando?'
          : e.message
      );
    } finally {
      setCarregando(false);
    }
  }, [mes]);

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((e) => setErro(`Erro ao carregar categorias: ${e.message}`));
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function adicionar(dados) {
    try {
      await criarTransacao(dados);
      await carregar();
    } catch (e) {
      setErro(e.message);
    }
  }

  async function remover(id) {
    try {
      await removerTransacao(id);
      await carregar();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <main className="container">
      <header className="topo">
        <h1>Minhas Finanças</h1>
        <div className="usuario">
          <span>Olá, {usuario.nome}</span>
          <button onClick={sair}>Sair</button>
        </div>
      </header>

      <div className="barra-mes">
        <label htmlFor="mes">Mês</label>
        <input
          id="mes"
          type="month"
          value={mes}
          onChange={(e) => e.target.value && setMes(e.target.value)}
        />
      </div>

      {erro && <p className="erro">{erro}</p>}

      <Resumo receitas={resumo.receitas} despesas={resumo.despesas} saldo={resumo.saldo} />
      <FormularioTransacao categorias={categorias} onAdicionar={adicionar} />

      {carregando ? (
        <p className="vazio">Carregando...</p>
      ) : (
        <ListaTransacoes transacoes={transacoes} onRemover={remover} />
      )}
    </main>
  );
}