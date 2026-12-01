import { startTransition } from "react"; // NOVO (Aula 12)
import { NavLink, Outlet, useNavigate } from "react-router";
import Header from "./Header";
import Rodape from "./Rodape";
import { useSessao } from "../contexto/SessaoContext"; // NOVO (Aula 12)

function Layout() {
  // NOVO (Aula 12): a sessão vem do contexto, sem props
  const { usuario, carregando, sair } = useSessao();
  const navigate = useNavigate();

  // NOVO (Aula 12): sai e volta para a lista. A navegação e o fim da sessão
  // vão na mesma transição, para a página atual não piscar sem usuário
  function encerrarSessao() {
    startTransition(() => {
      navigate("/");
      sair();
    });
  }

  return (
    <>
      <Header />
      <nav className="app-nav">
        <NavLink to="/" end>Eventos</NavLink>
        {/* ALTERADO (Aula 12, Etapa 3): só o ADMIN vê o que só ele pode fazer */}
        {usuario?.perfil === "ADMIN" && (
          <>
            <NavLink to="/eventos/novo">Novo evento</NavLink>
            <NavLink to="/admin">Painel</NavLink> {/* NOVO (Etapa 4) */}
          </>
        )}
        {/* NOVO (Aula 12, Etapa 4): qualquer perfil logado tem as suas inscrições */}
        {usuario && <NavLink to="/minhas-inscricoes">Minhas inscrições</NavLink>}
        <NavLink to="/sobre">Sobre o projeto</NavLink>

        {/* NOVO (Aula 12): a área da sessão, à direita do menu */}
        {!carregando && (
          <div className="sessao">
            {usuario ? (
              <>
                <span className="sessao-usuario">
                  Olá, {usuario.nome} <small>{usuario.perfil}</small>
                </span>
                <button type="button" className="sessao-sair" onClick={encerrarSessao}>
                  Sair
                </button>
              </>
            ) : (
              <>
                {/* NOVO (Aula 12, Etapa 2): o visitante vê as portas de entrada */}
                <NavLink to="/login">Entrar</NavLink>
                <NavLink to="/cadastro">Criar conta</NavLink>
              </>
            )}
          </div>
        )}
      </nav>

      <Outlet />

      <Rodape />
    </>
  );
}

export default Layout;
