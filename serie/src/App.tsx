import { useEffect, useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_API_KEY;

type Item = {
  id: number;
  title: string;
  image: string;
  backdrop: string;
  overview: string;
};

export default function App() {
  const [logged, setLogged] = useState(false);
  const [category, setCategory] = useState<"movie" | "tv">("movie");
  const [items, setItems] = useState<Item[]>([]);
  const [hero, setHero] = useState<Item | null>(null);
  const [selected, setSelected] = useState<Item | null>(null);

  const [query, setQuery] = useState("");

  // 🔥 FETCH (POPULAR O SEARCH)
  useEffect(() => {
    if (!logged) return;

    async function fetchData() {
      const url = query
        ? `https://api.themoviedb.org/3/search/${category}?api_key=${API_KEY}&language=es-ES&query=${query}`
        : `https://api.themoviedb.org/3/${category}/popular?api_key=${API_KEY}&language=es-ES`;

      const res = await fetch(url);
      const data = await res.json();

      const mapped: Item[] = data.results.map((i: any) => ({
        id: i.id,
        title: i.title || i.name,
        image: `https://image.tmdb.org/t/p/w300${i.poster_path}`,
        backdrop: `https://image.tmdb.org/t/p/original${i.backdrop_path}`,
        overview: i.overview,
      }));

      setItems(mapped);
      setHero(mapped[0] || null);
    }

    fetchData();
  }, [category, logged, query]);

  if (!logged) {
    return (
      <div className="login">
        <div className="login-box">
          <h1 className="brand">SeriesDavidme</h1>

          <button className="btn primary" onClick={() => setLogged(true)}>
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1 className="brand">SeriesDavidme</h1>

        <div className="nav">
          <button
            className={category === "movie" ? "active" : ""}
            onClick={() => setCategory("movie")}
          >
            Películas
          </button>
          <button
            className={category === "tv" ? "active" : ""}
            onClick={() => setCategory("tv")}
          >
            Series
          </button>
        </div>

        {/* 🔥 SEARCH BAR */}
        <input
          className="input search"
          placeholder="Buscar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="btn exit" onClick={() => setLogged(false)}>
          Salir
        </button>
      </header>

      {/* HERO */}
      {hero && (
        <section
          className="hero"
          style={{ backgroundImage: `url(${hero.backdrop})` }}
        >
          <div className="hero-overlay">
            <h1>{hero.title}</h1>
            <p>{hero.overview}</p>
          </div>
        </section>
      )}

      {/* LISTA */}
      <section className="row-section">
        <h2>{query ? "Resultados" : "Populares"}</h2>

        <div className="row">
          {items.map((item) => (
            <div
              key={item.id}
              className="card"
              onClick={() => setSelected(item)}
            >
              <img src={item.image} alt={item.title} />
              <div className="card-overlay">
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.title} />
            <h2>{selected.title}</h2>
            <p>{selected.overview}</p>
            <button className="btn primary">▶ Reproducir</button>
          </div>
        </div>
      )}
    </div>
  );
}