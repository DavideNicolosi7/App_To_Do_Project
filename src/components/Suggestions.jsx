
/**
 * Suggestions renders category suggestion chips at the bottom of the list creator.
 * Clicking a chip can pre-fill the list name.
 */
export default function Suggestions({ onSelectChip }) {
  const suggestions = ["Spesa", "Lavoro", "Allenamento", "Viaggi"];

  return (
    <section className="todo-suggestions-section">
      <h3 className="todo-label-md todo-suggestions-title">
        Suggerimenti
      </h3>
      <div className="todo-suggestions-chips">
        {suggestions.map((chipName) => (
          <button
            key={chipName}
            type="button"
            className="todo-chip todo-label-md"
            onClick={() => onSelectChip(chipName)}
          >
            {chipName}
          </button>
        ))}
      </div>
    </section>
  );
}
