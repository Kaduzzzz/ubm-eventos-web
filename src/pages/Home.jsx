import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { listarEventos } from "../servicos/eventos"; // ALTERADO (Aula 10)
import EventoCard from "../components/EventoCard";

function Home() {
  const [params, setParams] = useSearchParams();
  const busca = params.get('q') ?? '';

  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  // cada clique em "Tentar novamente" muda este número e refaz a busca
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    // a função mora dentro do efeito: o setState só roda depois do await
    async function carregarEventos() {
      try {
        setEventos(await listarEventos()); // ALTERADO (Aula 10): o serviço
      } catch {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }
    carregarEventos();
  }, [recarga]);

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
            setRecarga((anterior) => anterior + 1);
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
