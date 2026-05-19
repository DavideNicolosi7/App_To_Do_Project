
/**
 * TaskRow represents a single task line in a list detail screen.
 * Handles circular checkbox status, inline editing, enter-key submissions, and task deletion.
 */
export default function TaskRow({
  text = '',
  completed = false,
  placeholder = "Elemento della lista",
  onTextChange,
  onToggleComplete,
  onRemove,
  onEnterPress
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onEnterPress) {
      onEnterPress();
    }
  };

  return (
    <div className="todo-task-row">
      {/* Custom Circular Checkbox */}
      <button
        type="button"
        className={`todo-checkbox-round ${completed ? 'todo-checked' : ''}`}
        onClick={onToggleComplete}
        aria-label={completed ? "Segna come incompleto" : "Segna come completato"}
      >
        {completed && (
          <span className="material-symbols-outlined todo-checkbox-check-icon">
            check
          </span>
        )}
      </button>

      {/* Task Inline Input */}
      <input
        type="text"
        className={`todo-task-input ${completed ? 'todo-checked' : ''}`}
        placeholder={placeholder}
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* Remove / Close Button */}
      <button
        type="button"
        className="todo-btn-remove"
        onClick={onRemove}
        aria-label="Rimuovi elemento"
      >
        <span className="material-symbols-outlined">
          close
        </span>
      </button>
    </div>
  );
}
