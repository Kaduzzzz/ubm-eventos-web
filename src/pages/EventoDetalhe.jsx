import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
// ALTERADO (Aula 10): as funções do serviço no lugar do axios
import { buscarEvento, excluirEvento } from "../servicos/eventos";

function EventoDetalhe() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  // DESAFIO (Aula 9): os Hooks novos ficam no topo, antes dos ifs
  const [excluindo, setExcluindo] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function carregarEvento() {
      try {
        setEvento(await buscarEvento(id)); // ALTERADO (Aula 10)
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
      <p className="detalhe-vagas">{evento.vagas} vagas disponíveis</p>

      {/* DESAFIO (Aula 9): exclusão pelo portal */}
      <button
        type="button"
        className="botao botao-perigo"
        onClick={excluir}
        disabled={excluindo}
      >
        {excluindo ? "Excluindo..." : "Excluir evento"}
      </button>
    </article>
  );
}

export default EventoDetalhe;
