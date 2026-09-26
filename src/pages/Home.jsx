import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import axios from "axios";
import EventoCard from "../components/EventoCard";

function Home() {
  const [params, setParams] = useSearchParams();
  const busca = params.get('q') ?? '';

  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  async function carregarEventos() {
    try {
      const resposta = await axios.get('http://localhost:3001/eventos');
      setEventos(resposta.data);
    } catch (excecao) {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarEventos();
  }, []);

  const eventosFiltrados = eventos.filter((evento) =>
    evento.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  if (carregando) {
    return <p className="aviso">Carregando eventos...</p>;
  }

  if (erro) {
    return (
      <section className="aviso">
        <p>Não foi possível carregar os eventos. Verifique se a API está em execução.</p>
        <button
          type="button"
          className="busca-limpar"
          onClick={() => {
            setErro(false);
            setCarregando(true);
            carregarEventos();
          }}
        >
          Tentar novamente
        </button>
      </section>
    );
  }

  return (
    <>
      <section className="busca">
        <input
          type="text"
          placeholder="Buscar evento pelo título..."
          value={busca}
          onChange={(e) => {
            const texto = e.target.value;
            if (texto) {
              setParams({ q: texto }, { replace: true });
            } else {
              setParams({});
            }
          }}
        />
        {busca !== '' && (
          <button type="button" className="busca-limpar" onClick={() => setParams({})}>
            Limpar
          </button>
        )}
      </section>

      {busca !== '' && (
        <p className="contador">
          {eventosFiltrados.length} evento(s) encontrado(s)
        </p>
      )}

      {eventosFiltrados.length === 0 ? (
        <p className="lista-vazia">
          Nenhum evento encontrado para "{busca}".
        </p>
      ) : (
        <main className="lista-eventos">
          {eventosFiltrados.map((evento) => (
            <EventoCard
              key={evento.id}
              id={evento.id}
              titulo={evento.titulo}
              tipo={evento.tipo}
              data={evento.data}
              local={evento.local}
              vagas={evento.vagas}
              palestrante={evento.palestrante}
            />
          ))}
        </main>
      )}
    </>
  );
}

export default Home;
