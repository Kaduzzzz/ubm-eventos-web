import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import EventoDetalhe from "./pages/EventoDetalhe";
import NovoEvento from "./pages/NovoEvento";
import Sobre from "./pages/Sobre";
import NaoEncontrado from "./pages/NaoEncontrado";
import Login from "./pages/Login"; // NOVO (Aula 12)
import Cadastro from "./pages/Cadastro"; // NOVO (Aula 12)
import "./App.css";

function App() {
  return (
    <Routes>
      {/* A Rota mãe com o Layout de navegação */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {/* NOVO (Aula 9): o formulário de cadastro */}
        <Route path="/eventos/novo" element={<NovoEvento />} />
        <Route path="/eventos/:id" element={<EventoDetalhe />} />
        <Route path="/sobre" element={<Sobre />} />
        {/* NOVO (Aula 12): as portas de entrada, públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        {/* Rota curinga para páginas que não existem */}
        <Route path="*" element={<NaoEncontrado />} /> 
      </Route>
    </Routes>
  );
}

export default App;
