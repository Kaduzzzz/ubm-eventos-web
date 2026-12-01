import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
// ALTERADO (Aula 10): as funções do serviço no lugar do axios
import {
  buscarEvento,
  excluirEvento,
  listarInscritos, // DESAFIO (Aula 10)
} from "../servicos/eventos";
import FormularioInscricao from "../components/FormularioInscricao"; // NOVO (Aula 10)
import { useSessao } from "../contexto/SessaoContext"; // NOVO (Aula 12)

function EventoDetalhe() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [inscritos, setInscritos] = useState([]); // DESAFIO (Aula 10)
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  // DESAFIO (Aula 9): os Hooks novos ficam no topo, antes dos ifs
  const [excluindo, setExcluindo] = useState(false);
  const navigate = useNavigate();
  const { usuario } = useSessao(); // NOVO (Aula 12): quem está vendo a página

  useEffect(() => {
    async function carregarEvento() {
      try {
        // DESAFIO (Aula 10): o evento e os inscritos, ao mesmo tempo
        const [dados, lista] = await Promise.all([
          buscarEvento(id),
          listarInscritos(id),
        ]);
        setEvento(dados);
        setInscritos(lista);
      } catch {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }
    carregarEvento();
  }, [id]);

  // DESAFIO (Aula 9): apaga o evento e volta para a lista
  async function excluir() {
    const confirmou = window.confirm(`Deseja excluir o evento "${evento.titulo}"?`);
    if (!confirmou) return; // cancelou: nada acontece

    setExcluindo(true);
    try {
      await excluirEvento(id); // 204 — ALTERADO (Aula 10): o serviço
      navigate("/");
    } catch {
      window.alert("Não foi possível excluir o evento.");
      setExcluindo(false); // libera o botão para tentar de novo
    }
  }

  // NOVO (Aula 10): a ficha chama esta função quando a API responde 201
  function registrarInscricao() {
    // forma funcional do set: o novo evento sai do ANTERIOR
    setEvento((anterior) => ({
      ...anterior,
      inscritos: anterior.inscritos + 1,
      vagasRestantes: anterior.vagasRestantes - 1,
    }));
    // DESAFIO (Aula 10): relê a lista — o nome novo aparece sem F5
    listarInscritos(id)
      .then(setInscritos)
      .catch(() => {}); // se falhar, a lista anterior continua
  }

  if (carregando) {
    return <p className="aviso">Carregando detalhes do evento...</p>;
  }

  if (erro) {
    return (
      <section className="aviso">
        <p>Não foi possível encontrar este evento.</p>
        <Link to="/" className="voltar">← Voltar para eventos</Link>
      </section>
    );
  }

  return (
    <article className="detalhe">
      <Link to="/" className="voltar">← Voltar para eventos</Link>
      <br /><br />
      <span className="detalhe-tipo">{evento.tipo}</span>
      <h2>{evento.titulo}</h2>
      <p className="detalhe-info"><strong>Data:</strong> {evento.data}</p>
      <p className="detalhe-info"><strong>Local:</strong> {evento.local}</p>
      {evento.palestrante && (
        <p className="detalhe-info"><strong>Palestrante:</strong> {evento.palestrante}</p>
      )}
      {/* ALTERADO (Aula 10): as vagas que sobram, calculadas pela API */}
      <p className="detalhe-vagas">
        {evento.vagasRestantes} de {evento.vagas} vagas disponíveis
      </p>

      {/* NOVO (Aula 10): a inscrição */}
      <section className="inscricao">
        <h3>Inscreva-se</h3>
        <FormularioInscricao
          eventoId={evento.id}
          esgotado={evento.vagasRestantes <= 0}
          aoInscrever={registrarInscricao}
        />
      </section>

      {/* DESAFIO (Aula 10): quem já se inscreveu — só os nomes */}
      <section className="inscricao">
        <h3>Inscritos ({inscritos.length})</h3>
        {inscritos.length === 0 ? (
          <p className="inscritos-vazio">Ninguém se inscreveu ainda.</p>
        ) : (
          <ol className="lista-inscritos">
            {inscritos.map((inscrito) => (
              <li key={inscrito.id}>{inscrito.nome}</li>
            ))}
          </ol>
        )}
      </section>

      {/* DESAFIO (Aula 9): exclusão pelo portal
          ALTERADO (Aula 12): só o ADMIN vê o botão — quem proíbe de verdade é a API (403) */}
      {usuario?.perfil === "ADMIN" && (
        <button
          type="button"
          className="botao botao-perigo"
          onClick={excluir}
          disabled={excluindo}
        >
          {excluindo ? "Excluindo..." : "Excluir evento"}
        </button>
      )}
    </article>
  );
}

export default EventoDetalhe;
