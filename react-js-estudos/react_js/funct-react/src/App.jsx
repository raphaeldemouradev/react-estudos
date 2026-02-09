import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppNavigation } from './hooks/useAppNavigation';
import './App.css'

function App() {
  const navigate = useNavigate();

  const [click, setClick] = useState(0);
  const [name, setName] = useState("");

  const { irParaPerfil } = useAppNavigation();

  return (
    <div>
      <nav>
        <Link to={"/perfil"}>Perfil</Link>
        <Link to={"/favoritos"}>Favoritos</Link>
      </nav>
      <div>
        <button onClick={() => {setClick(click + 1); setName("Azul")}}>Azul</button>
        <button onClick={() => {setClick(click + 1); setName("Amarelo")}}>Amarelo</button>
        <button onClick={() => {setClick(click + 1); setName("Vermelho")}}>Vermelho</button>
        <button onClick={() => {setClick(click + 1); setName("Verde")}}>Verde</button>
      </div>

      <div>
        <p>Cor clicada {name} licou em: {click}</p>
      </div>

      <div>
        { name ? <p>{name}</p> : <p>click em algum</p>}
      </div>

      <button onClick={() => navigate('/pag')}>Next</button>
      <br />
      <br />
      <button onClick={irParaPerfil}>Ir para Perfil</button>
      
    </div>
  )
}

export default App
