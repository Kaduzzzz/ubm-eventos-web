import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import EventoDetalhe from "./pages/EventoDetalhe";
import Sobre from "./pages/Sobre";
import NaoEncontrado from "./pages/NaoEncontrado";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* A Rota mãe com o Layout de navegação[cite: 1] */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/eventos/:id" element={<EventoDetalhe />} />
        <Route path="/sobre" element={<Sobre />} />
        {/* Rota curinga para páginas que não existem[cite: 1] */}
        <Route path="*" element={<NaoEncontrado />} /> 
      </Route>
    </Routes>
  );
}

export default App;