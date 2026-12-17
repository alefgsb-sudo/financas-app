import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function TelaAuth() {
  const { entrar, cadastrar } = useAuth();
  const [modo, setModo] = useState('login');
  const [form, setForm] = useState({ nome: '', email: '', senha: '' });
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const ehLogin = modo === 'login';

  function atualizar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function alternar() {
    setModo(ehLogin ? 'cadastro' : 'login');
    setErro('');
  }

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setEnviando(true);

    try {
      if (ehLogin) {
        await entrar(form.email, form.senha);
      } else {
        await cadastrar(form.nome, form.email, form.senha);
      }
    } catch (err) {
      setErro(
        err.message === 'Failed to fetch'
          ? 'Não foi possível conectar à API. Ela está rodando?'
          : err.message
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="auth">
      <form className="auth-card" onSubmit={enviar}>
        <h1>Minhas Finanças</h1>
        <p className="auth-sub">{ehLogin ? 'Entre na sua conta' : 'Crie sua conta'}</p>

        {!ehLogin && (
          <input
            name="nome"
            placeholder="Nome"
            value={form.nome}
            onChange={atualizar}
            autoComplete="name"
            required
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="E-mail"
          value={form.email}
          onChange={atualizar}
          autoComplete="email"
          required
        />
        <input
          name="senha"
          type="password"
          placeholder={ehLogin ? 'Senha' : 'Senha (mínimo 8 caracteres)'}
          value={form.senha}
          onChange={atualizar}
          autoComplete={ehLogin ? 'current-password' : 'new-password'}
          required
        />

        {erro && <p className="erro">{erro}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Aguarde...' : ehLogin ? 'Entrar' : 'Criar conta'}
        </button>

        <button type="button" className="link" onClick={alternar}>
          {ehLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entre'}
        </button>
      </form>
    </main>
  );
}