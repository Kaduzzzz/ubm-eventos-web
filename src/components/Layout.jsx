import { NavLink, Outlet } from "react-router";
import Header from "./Header";
import Rodape from "./Rodape";

function Layout() {
  return (
    <>
      <Header />
      <nav className="app-nav">
        <NavLink to="/" end>Eventos</NavLink>
        {/* NOVO (Aula 9): leva ao formulário de cadastro */}
        <NavLink to="/eventos/novo">Novo evento</NavLink>
        <NavLink to="/sobre">Sobre o projeto</NavLink>
      </nav>

      <Outlet />

      <Rodape />
    </>
  );
}

export default Layout;
