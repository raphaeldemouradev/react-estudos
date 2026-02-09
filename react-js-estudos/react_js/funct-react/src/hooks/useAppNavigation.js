import { useNavigate } from 'react-router-dom'

export function useAppNavigation() {
    const navigate = useNavigate();

    const irParaPerfil = () => {
        console.log("Navegando para o perfil...")
        navigate('/perfil')
    }

    const voltarComSeguranca = () => {
        if (window.confirm("Deseja sair desta página?")) {
            navigate(-1);
        }
    };

    return { irParaPerfil, voltarComSeguranca }
}