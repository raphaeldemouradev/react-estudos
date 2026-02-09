import Navbar from './components/navbar/Navbar'
import './App.css'

const url = "https://rickandmortyapi.com/api/character/1"

function App() {
  async function callApi() {
    try {
      // Tenta executar o pedido
      const res = await fetch(url)

      //Verifica se o servidor responde
      if (!res.ok) throw new Error("Erro de rede ou de URL")
      const obj = await res.json();
      console.log("Sucesso:",obj.status)
    } catch (e) {
      //Se wifi cair ou URL falhar
      console.error("Ops! Ocorreu um problema", e.message)
    } 
  }

  return (
    <div className='content'>
      <Navbar />
      <h1>Hello Wolrd</h1>
      <button onClick={callApi}>Click</button>
    </div>
  )
}

export default App
