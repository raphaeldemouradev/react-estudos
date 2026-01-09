import { useNavigate } from "react-router-dom"

export function Navbar() {
    const navegate = useNavigate()

    function pagSearch() {
        navegate('/Search')
    }

    return (
        <div>
            <h1>AppNome</h1>
            <button onClick={pagSearch}>Clique para navegar</button>
        </div>
    )
}