import React from "react";
import { useNavigate } from "react-router-dom";

function Contact() {

    // Variavel de navegaçao do React
    const navgate = useNavigate();

    // Funçao dessa navegçao para onde ela vai com as informaçoes
    function setNavega() {
        navgate('/Home')
    }

    return (
        <div>
            <h1>Página de Contato</h1>
            <button onClick={setNavega}>Voltar para Home</button>
        </div>
    )
}

export default Contact