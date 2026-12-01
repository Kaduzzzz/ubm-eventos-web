import { Link } from "react-router"; // NOVO: importa o Link[cite: 1]
import "./EventoCard.css";

// Adicione o 'id' aqui na lista de props[cite: 1]
function EventoCard({ id, titulo, tipo, data, local, vagas, palestrante }) {
  return (
    <article className="evento-card">
      <span className="evento-tipo">{tipo}</span>
      <h3>{titulo}</h3>
      <p className="evento-info">{data} • {local}</p>
      {/* o banco não tem palestrante: a linha só aparece se a API mandar */}
      {palestrante && <p className="evento-info">⚔️ Mestre: {palestrante}</p>}
      <p className="evento-vagas">✦ {vagas} vagas disponíveis</p>
      
      {/* NOVO: O botão mágico que leva para os detalhes[cite: 1] */}
      <Link to={`/eventos/${id}`} className="evento-link">
        Inspecionar Pergaminho
      </Link>
    </article>
  );
}

export default EventoCard;