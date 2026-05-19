
/**
 * TopAppBar renders the header bar.
 * In 'home' view, it shows menu button, title "Le mie Liste", and profile.
 * In 'edit' view, it shows a back button, title, and a "Salva" button.
 */
export default function TopAppBar({ 
  view, 
  title = "Le mie Liste", 
  onBack, 
  onSave, 
  saveText = "Salva",
  onMenuClick,
  onProfileClick
}) {
  if (view === 'home') {
    return (
      <header className="todo-header border-bottom border-light">
        <div className="d-flex align-items-center gap-3">
          <button 
            type="button" 
            className="todo-btn-icon" 
            onClick={onMenuClick}
            aria-label="Menu principale"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="todo-header-title todo-headline-sm">{title}</h1>
        </div>
        <button 
          type="button" 
          className="todo-btn-icon" 
          onClick={onProfileClick}
          aria-label="Profilo utente"
        >
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </header>
    );
  }

  // Edit / transactional screen header
  return (
    <header className="todo-header border-bottom border-light">
      <button 
        type="button" 
        className="todo-btn-icon" 
        onClick={onBack}
        aria-label="Indietro alla home"
      >
        <span className="material-symbols-outlined">arrow_back</span>
      </button>
      <h1 className="todo-header-title todo-headline-sm">{title}</h1>
      <button 
        type="button" 
        className={`todo-btn-text ${saveText === 'Fatto!' ? 'todo-success' : ''}`}
        onClick={onSave}
      >
        {saveText}
      </button>
    </header>
  );
}
