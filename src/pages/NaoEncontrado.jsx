import { Link } from "react-router";

function NaoEncontrado() {
  return (
    <section className="aviso">
      <p>A página que você procura não foi encontrada.</p>
      <Link to="/" className="voltar">← Voltar para eventos</Link>
    </section>
  );
}

export default NaoEncontrado;
