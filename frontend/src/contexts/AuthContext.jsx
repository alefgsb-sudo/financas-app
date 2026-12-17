import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const sair = useCallback(() => {
    api.limparToken();
    setUsuario(null);
  }, []);

  useEffect(() => {
    api.definirAoExpirar(() => setUsuario(null));

    if (!api.obterToken()) {
      setCarregando(false);
      return;
    }

    api
      .obterUsuario()
      .then(setUsuario)
      .catch(() => api.limparToken())
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email, senha) {
    const resposta = await api.entrar(email, senha);
    api.salvarToken(resposta.token);
    setUsuario(resposta.usuario);
  }

  async function cadastrar(nome, email, senha) {
    const resposta = await api.cadastrar(nome, email, senha);
    api.salvarToken(resposta.token);
    setUsuario(resposta.usuario);
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, entrar, cadastrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}