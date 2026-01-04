import { useEffect, useMemo, useState } from "react";
import eventosData from "./data/eventos.json";

import Filters from "./components/Filters.jsx";
import EventCard from "./components/EventCard.jsx";
import EventDetail from "./components/EventDetail.jsx";
import Favorites from "./components/Favorites.jsx";
import "./App.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [events, setEvents] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("Todas");

  const [selectedId, setSelectedId] = useState(null);
  const [favorites, setFavorites] = useState([]); // IDs

  // Carga (simulada)
  useEffect(() => {
    setLoading(true);
    setErrorMsg("");

    const timer = setTimeout(() => {
      try {
        const data = Array.isArray(eventosData) ? eventosData : [];

        if (data.length === 0) {
          setEvents([]);
          setErrorMsg("No hay eventos disponibles (JSON vacío).");
        } else {
          setEvents(data);
        }
      } catch {
        setEvents([]);
        setErrorMsg("Error al cargar los eventos.");
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const categories = useMemo(() => {
    const set = new Set(events.map((event) => event.categoria));
    return ["Todas", ...Array.from(set)];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    return events.filter((event) => {
      const matchesText =
        event.titulo.toLowerCase().includes(q) ||
        event.lugar.toLowerCase().includes(q);

      const matchesCategory =
        category === "Todas" ? true : event.categoria === category;

      return matchesText && matchesCategory;
    });
  }, [events, searchText, category]);

  const selectedEvent = useMemo(() => {
    return events.find((event) => event.id === selectedId) || null;
  }, [events, selectedId]);

  function addFavorite(id) {
    setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function removeFavorite(id) {
    setFavorites((prev) => prev.filter((x) => x !== id));
  }

  function goToDetail(id) {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToList() {
    setSelectedId(null);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Agenda de eventos</h1>
        <p className="subtitle">QuickPlan · Eventos del centro</p>
      </header>

      {loading && <p className="status">Cargando…</p>}

      {!loading && errorMsg && (
        <div className="error">
          <strong>⚠️</strong> {errorMsg}
        </div>
      )}

      {!loading && !errorMsg && (
        <>
          {selectedEvent ? (
            <EventDetail
              event={selectedEvent}
              isFavorite={favorites.includes(selectedEvent.id)}
              onAddFavorite={() => addFavorite(selectedEvent.id)}
              onBack={backToList}
            />
          ) : (
            <div className="topGrid">
              <div className="panel">
                <Filters
                  searchText={searchText}
                  onSearchText={setSearchText}
                  category={category}
                  onCategory={setCategory}
                  categories={categories}
                />

                <p className="counter">
                  Mostrando <strong>{filteredEvents.length}</strong> de{" "}
                  <strong>{events.length}</strong> eventos
                </p>

                <div className="list">
                  {filteredEvents.map((e) => (
                    <EventCard
                      key={e.id}
                      event={e}
                      onDetail={() => goToDetail(e.id)}
                    />
                  ))}

                  {filteredEvents.length === 0 && (
                    <p className="status">No hay resultados con ese filtro.</p>
                  )}
                </div>
              </div>

              <div className="panel">
                <Favorites
                  events={events}
                  favorites={favorites}
                  onRemove={removeFavorite}
                  onOpenDetail={goToDetail}
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
