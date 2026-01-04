export default function Filters({
  searchText,
  onSearchText,
  category,
  onCategory,
  categories,
}) {
  return (
    <div className="filters">
      <div className="field">
        <label>Buscar (título o lugar)</label>
        <input
          value={searchText}
          onChange={(e) => onSearchText(e.target.value)}
          placeholder="Ej: Taller, biblioteca, salón…"
        />
      </div>

      <div className="field">
        <label>Categoría</label>
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
