import { useNavigate } from 'react-router-dom'
import './pag.css'

function Pag() {
  const navigate = useNavigate();
  
  return (
    <div>
      <p>Prop ta On</p>
      <button onClick={() => navigate("/app")}>Return</button>
    </div>
  )
}

export default Pag
