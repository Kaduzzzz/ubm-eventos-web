import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import EventoDetalhe from "./pages/EventoDetalhe";
import NovoEvento from "./pages/NovoEvento";
import Sobre from "./pages/Sobre";
import NaoEncontrado from "./pages/NaoEncontrado";
import Login from "./pages/Login"; // NOVO (Aula 12)
import Cadastro from "./pages/Cadastro"; // NOVO (Aula 12)
import RotaProtegida from "./components/RotaProtegida"; // NOVO (Aula 12)
import MinhasInscricoes from "./pages/MinhasInscricoes"; // NOVO (Aula 12)
import PainelAdmin from "./pages/PainelAdmin"; // NOVO (Aula 12)
import "./App.css";

function App() {
  return (
    <Routes>
      {/* A Rota mãe com o Layout de navegação */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/eventos/:id" element={<EventoDetalhe />} />
        <Route path="/sobre" element={<Sobre />} />
        {/* NOVO (Aula 12): as portas de entrada, públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* NOVO (Aula 12, Etapa 4): rotas de qualquer usuário logado */}
        <Route element={<RotaProtegida />}>
          <Route path="/minhas-inscricoes" element={<MinhasInscricoes />} />
        </Route>

        {/* NOVO (Aula 12, Etapa 3): rotas só do administrador */}
        <Route element={<RotaProtegida perfis={["ADMIN"]} />}>
          {/* MOVIDO (Aula 12): o formulário da Aula 9 agora é do ADMIN */}
          <Route path="/eventos/novo" element={<NovoEvento />} />
          <Route path="/admin" element={<PainelAdmin />} /> {/* NOVO (Etapa 4) */}
        </Route>

        {/* Rota curinga para páginas que não existem */}
        <Route path="*" element={<NaoEncontrado />} /> 
      </Route>
    </Routes>
  );
}

export default App;
