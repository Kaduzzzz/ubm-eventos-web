// src/pages/MinhasInscricoes.jsx — o painel do aluno: atende a /minhas-inscricoes (NOVO, Aula 12)
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { listarMinhasInscricoes, cancelarInscricao } from "../servicos/conta"; // DESAFIO (Aula 12): + cancelarInscricao
import { mensagensDeErro } from "../servicos/api"; // DESAFIO (Aula 12)
import { useSessao } from "../contexto/SessaoContext";

// "2026-11-19T21:40:12.345Z" -> "19/11/2026"
function formatarData(iso) {
  return new Date(iso).toLocaleDateString("pt-BR");
}

function MinhasInscricoes() {
  // a RotaProtegida garante: quando esta página aparece, usuario NÃO é null
  const { usuario } = useSessao();
  const [inscricoes, setInscricoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [cancelando, setCancelando] = useState(null); // DESAFIO (Aula 12): o id em cancelamento

  // os três estados de sempre (Aula 5): carregando, erro, sucesso
  useEffect(() => {
    async function carregarInscricoes() {
      try {
        // GET /me/inscricoes: a API sabe QUEM pede pelo token (interceptor)
        setInscricoes(await listarMinhasInscricoes());
      } catch {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }
    carregarInscricoes();
  }, []);

  // DESAFIO (Aula 12): desiste de uma inscrição e tira o item da lista
  async function cancelar(inscricao) {
    // ação destrutiva: sempre pede confirmação antes
    const confirmou = window.confirm(
      `Cancelar a sua inscrição em "${inscricao.evento.titulo}"?`
    );
    if (!confirmou) return;

    setCancelando(inscricao.id); // trava SÓ o botão deste item
    try {
      await cancelarInscricao(inscricao.id); // 204
      // tira o item sem reler a API (forma funcional do set, com filter)
      setInscricoes((anteriores) => anteriores.filter((i) => i.id !== inscricao.id));
    } catch (erro) {
      window.alert(mensagensDeErro(erro).join("\n")); // 404 ou API fora do ar
    } finally {
      setCancelando(null);
    }
  }

  if (carregando) {
    return <p className="aviso">Carregando as suas inscrições...</p>;
  }

  if (erro) {
    return <p className="aviso">Não foi possível carregar as suas inscrições.</p>;
  }

  return (
    <section className="pagina painel">
      <h2>Minhas inscrições</h2>
      <p className="painel-resumo">
        {usuario.nome} · {inscricoes.length}{" "}
        {inscricoes.length === 1 ? "inscrição" : "inscrições"}
      </p>

      {inscricoes.length > 0 ? (
        <ul className="minhas-inscricoes">
          {inscricoes.map((inscricao) => (
            <li key={inscricao.id}>
              <div>
                {/* o evento vem DENTRO da inscrição: o select atravessou a relação */}
                <Link to={`/eventos/${inscricao.evento.id}`}>{inscricao.evento.titulo}</Link>
                <span>{inscricao.evento.data} — {inscricao.evento.local}</span>
              </div>
              {/* DESAFIO (Aula 12): a data e o botão, juntos à direita */}
              <div className="inscricao-acoes">
                <small>Inscrição feita em {formatarData(inscricao.criadaEm)}</small>
                <button
                  type="button"
                  className="botao-cancelar"
                  onClick={() => cancelar(inscricao)}
                  disabled={cancelando === inscricao.id}
                >
                  {cancelando === inscricao.id ? "Cancelando..." : "Cancelar inscrição"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="lista-vazia">
          Você ainda não se inscreveu em nenhum evento.{" "}
          <Link to="/">Ver os eventos</Link>
        </p>
      )}
    </section>
  );
}

export default MinhasInscricoes;
