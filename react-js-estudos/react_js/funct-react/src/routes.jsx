import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Pag from "./components/pag/Pag";
import Perfil from "./pages/Perfil";

export const router =
createBrowserRouter([
    {
        path: "/app",
        element: <App />
    },
    {
        path: "/pag",
        element: <Pag />,
    },
    {
        path: "/perfil",
        element: <Perfil />,
    }
])