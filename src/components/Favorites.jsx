export default function Favorites({ events, favorites, onRemove, onOpenDetail }) {
  const favoriteEvents = favorites
    .map((id) => events.find((e) => e.id === id))
    .filter(Boolean);

  return (
    <div>
      <h2>Favoritos</h2>

      {favoriteEvents.length === 0 ? (
        <p className="status">Aún no has añadido favoritos.</p>
      ) : (
        <ul className="favList">
          {favoriteEvents.map((e) => (
            <li key={e.id} className="favItem">
              <button className="link" onClick={() => onOpenDetail(e.id)}>
                {e.titulo}
              </button>

              <button className="btn small danger" onClick={() => onRemove(e.id)}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
