import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Cria as rotas importadas 
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// os Componentes das rotas 
import Home from './routes/Home.jsx';
import Contact from './routes/Contact.jsx';
import Search from './components/Search.jsx';

// path: caminho
// element: renderizaçao
const router = createBrowserRouter([
  {
    path: "/Home",
    element: <Home />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/Search",
    element: <Search />
  }
])

// RouterProvider usado para renderizar a todos os navegadores
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
