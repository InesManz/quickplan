export default function EventDetail({ event, isFavorite, onAddFavorite, onBack }) {
  return (
    <div className="panel">
      <button className="btn ghost" onClick={onBack}>
        ← Volver
      </button>

      <h2 className="detailTitle">{event.titulo}</h2>

      <p className="meta">
        <span className="badge">{event.categoria}</span>
        <span>📅 {event.fecha}</span>
        <span>📍 {event.lugar}</span>
      </p>

      <p className="detailDesc">{event.descripcion}</p>

      <button className="btn" onClick={onAddFavorite} disabled={isFavorite}>
        {isFavorite ? "En favoritos" : "Añadir a favoritos"}
      </button>
    </div>
  );
}
