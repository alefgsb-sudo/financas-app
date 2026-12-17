import { useAuth } from './contexts/AuthContext';
import TelaAuth from './pages/TelaAuth';
import Painel from './pages/Painel';

export default function App() {
  const { usuario, carregando } = useAuth();

  if (carregando) return <p className="vazio">Carregando...</p>;

  return usuario ? <Painel /> : <TelaAuth />;
}