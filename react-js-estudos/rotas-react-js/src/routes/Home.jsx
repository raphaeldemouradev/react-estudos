import React from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/navbar/Navbar";

function Home() {
    const navegate = useNavigate()

    function navega() {
        navegate('/Contact')
    }

    return (
        <div>
            <Navbar />

            <h1>Home</h1>
            <button onClick={navega}>Ir para contato</button>
        </div>
    )
}

export default Home