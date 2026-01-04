export default function EventCard({ event, onDetail }) {
  return (
    <div className="card">
      <div className="cardMain">
        <h3>{event.titulo}</h3>
        <p className="meta">
          <span className="badge">{event.categoria}</span>
          <span>📅 {event.fecha}</span>
          <span>📍 {event.lugar}</span>
        </p>
      </div>

      <button className="btn" onClick={onDetail}>Ver detalle</button>
    </div>
  );
}
