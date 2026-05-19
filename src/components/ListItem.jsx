
/**
 * ListItem represents a clickable card in the list of lists.
 * Renders category icon, title, completion metadata, and navigation arrow.
 */
export default function ListItem({ 
  title, 
  items = [], 
  category = 'lavoro', 
  onClick 
}) {
  // Mapping categories to their material icon name and CSS color class
  const getCategoryConfig = (cat) => {
    switch (cat.toLowerCase()) {
      case 'spesa':
        return { icon: 'shopping_cart', cssClass: 'todo-icon-spesa' };
      case 'compere':
        return { icon: 'sell', cssClass: 'todo-icon-compere' };
      case 'bollette':
        return { icon: 'payments', cssClass: 'todo-icon-bollette' };
      case 'lavoro':
      default:
        return { icon: 'work', cssClass: 'todo-icon-lavoro' };
    }
  };

  const { icon, cssClass } = getCategoryConfig(category);

  // Calculate remaining incomplete items
  const totalCount = items.length;
  const remainingCount = items.filter(item => !item.completed).length;

  // Determine metadata text to match Stitch closely
  const getMetadataText = () => {
    if (totalCount === 0) {
      return "Tutto completato!";
    }
    if (remainingCount === 0) {
      return "Tutto completato!";
    }
    if (category === 'bollette') {
      return `${remainingCount} ${remainingCount === 1 ? 'elemento' : 'elementi'} in scadenza`;
    }
    return `${remainingCount} ${remainingCount === 1 ? 'elemento' : 'elementi'} rimasti`;
  };

  return (
    <div 
      className="todo-list-item" 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
    >
      <div className="todo-list-item-content">
        <div className={`todo-list-icon-wrapper ${cssClass}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
          <h3 className="todo-headline-sm todo-list-title">{title}</h3>
          <p className="todo-label-sm todo-list-subtitle">
            {getMetadataText()}
          </p>
        </div>
      </div>
      <span className="material-symbols-outlined todo-list-chevron">
        chevron_right
      </span>
    </div>
  );
}
