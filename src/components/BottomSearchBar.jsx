
/**
 * BottomSearchBar anchors at the bottom of the home view.
 * It contains a responsive search bar and the Floating Action Button (FAB) "+".
 */
export default function BottomSearchBar({ 
  searchQuery = '', 
  onSearchChange, 
  onFabClick 
}) {
  return (
    <div className="todo-bottom-container">
      <div className="todo-bottom-flex">
        {/* Search Field */}
        <div className="todo-search-wrapper">
          <span className="material-symbols-outlined todo-search-icon">
            search
          </span>
          <input 
            type="text" 
            className="todo-search-input" 
            placeholder="Cerca liste..." 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        {/* Floating Action Button */}
        <button 
          type="button" 
          className="todo-fab" 
          onClick={onFabClick}
          aria-label="Crea una nuova lista"
        >
          <span className="material-symbols-outlined todo-fab-icon">
            add
          </span>
        </button>
      </div>
    </div>
  );
}
