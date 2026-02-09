import { useAppNavigation } from '../hooks/useAppNavigation';

function Perfil() {
  const { voltarComSeguranca } = useAppNavigation();

  return (
    <div>
      <h1>👤 Perfil do Usuário</h1>
      <p>Bem-vindo à sua área exclusiva.</p>
      <button onClick={voltarComSeguranca}>Sair do Perfil</button>
    </div>
  );
}

export default Perfil;