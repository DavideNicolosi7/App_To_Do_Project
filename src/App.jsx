import { useState, useEffect } from 'react';
import MobileContainer from './components/MobileContainer';
import TopAppBar from './components/TopAppBar';
import WelcomeCard from './components/WelcomeCard';
import ListItem from './components/ListItem';
import BottomSearchBar from './components/BottomSearchBar';
import TaskRow from './components/TaskRow';
import Suggestions from './components/Suggestions';

// Initial pre-populated To-Do lists matching Stitch's original elements
const initialLists = [
  {
    id: 'list-1',
    title: 'Spesa',
    category: 'spesa',
    items: [
      { id: 'item-1-1', text: 'Pane', completed: false },
      { id: 'item-1-2', text: 'Latte', completed: false },
      { id: 'item-1-3', text: 'Frutta di stagione', completed: false },
      { id: 'item-1-4', text: 'Pasta integrale', completed: false },
      { id: 'item-1-5', text: 'Salsa di pomodoro', completed: false },
      { id: 'item-1-6', text: 'Formaggio grattugiato', completed: false },
      { id: 'item-1-7', text: 'Olio extravergine', completed: false },
      { id: 'item-1-8', text: 'Caffè macinato', completed: false },
      { id: 'item-1-9', text: 'Biscotti', completed: false },
      { id: 'item-1-10', text: 'Uova biologiche', completed: false },
      { id: 'item-1-11', text: 'Sale fino', completed: false },
      { id: 'item-1-12', text: 'Zucchero di canna', completed: false },
      { id: 'item-1-13', text: 'Yogurt greco', completed: true }
    ]
  },
  {
    id: 'list-2',
    title: 'Compere',
    category: 'compere',
    items: [
      { id: 'item-2-1', text: 'Scarpe da ginnastica', completed: false },
      { id: 'item-2-2', text: 'Regalo per compleanno mamma', completed: false },
      { id: 'item-2-3', text: 'Libro consigliato', completed: false },
      { id: 'item-2-4', text: 'Cuffie wireless', completed: false },
      { id: 'item-2-5', text: 'Maglietta bianca', completed: false },
      { id: 'item-2-6', text: 'Occhiali da sole nuovi', completed: true }
    ]
  },
  {
    id: 'list-3',
    title: 'Pagare Bollette',
    category: 'bollette',
    items: [
      { id: 'item-3-1', text: 'Bolletta della luce', completed: false },
      { id: 'item-3-2', text: 'Bolletta del gas', completed: false },
      { id: 'item-3-3', text: 'Abbonamento internet fibra', completed: true }
    ]
  },
  {
    id: 'list-4',
    title: 'Lavoro',
    category: 'lavoro',
    items: [
      { id: 'item-4-1', text: 'Revisione report mensile', completed: true },
      { id: 'item-4-2', text: 'Rispondere alle email dei clienti', completed: true },
      { id: 'item-4-3', text: 'Aggiornare calendario riunioni', completed: true }
    ]
  }
];

let idCounter = 0;
const generateUniqueId = (prefix = 'item') => {
  idCounter += 1;
  return `${prefix}-${idCounter}-${Math.floor(Math.random() * 10000000)}`;
};


export default function App() {
  // --- States ---
  const [lists, setLists] = useState(() => {
    const saved = localStorage.getItem('gestore_liste_todo_data');
    return saved ? JSON.parse(saved) : initialLists;
  });

  const [currentView, setCurrentView] = useState('home'); // 'home' | 'edit'
  const [selectedListId, setSelectedListId] = useState(null); // null means "creating a new list"
  const [searchQuery, setSearchQuery] = useState('');

  // Editing view states
  const [editingTitle, setEditingTitle] = useState('');
  const [editingCategory, setEditingCategory] = useState('lavoro');
  const [editingItems, setEditingItems] = useState([]);
  const [quickAddText, setQuickAddText] = useState('');
  const [saveButtonText, setSaveButtonText] = useState('Salva');

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('gestore_liste_todo_data', JSON.stringify(lists));
  }, [lists]);

  // --- Handlers ---
  const handleOpenList = (list) => {
    setSelectedListId(list.id);
    setEditingTitle(list.title);
    setEditingCategory(list.category);
    
    // Ensure there is always at least one empty task at the bottom to type into
    const listItems = [...list.items];
    if (listItems.length === 0 || listItems[listItems.length - 1].text.trim() !== '') {
      listItems.push({ id: generateUniqueId('item-temp'), text: '', completed: false });
    }
    setEditingItems(listItems);
    setSaveButtonText('Salva');
    setCurrentView('edit');
  };

  const handleCreateNewList = () => {
    setSelectedListId(null);
    setEditingTitle('');
    setEditingCategory('lavoro');
    // Start with a single placeholder empty task row
    setEditingItems([
      { id: generateUniqueId('item-temp'), text: '', completed: false }
    ]);
    setSaveButtonText('Salva');
    setCurrentView('edit');
  };

  // Task rows actions in editing view
  const handleTaskTextChange = (itemId, newText) => {
    setEditingItems(prev => {
      const updated = prev.map(item => 
        item.id === itemId ? { ...item, text: newText } : item
      );

      // Dynamically add a new blank row if they type in the last row
      const lastItem = updated[updated.length - 1];
      if (lastItem && lastItem.id === itemId && newText.trim() !== '') {
        updated.push({
          id: generateUniqueId('item-temp'),
          text: '',
          completed: false
        });
      }
      return updated;
    });
  };

  const handleToggleTaskComplete = (itemId) => {
    setEditingItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, completed: !item.completed } : item
    ));
  };

  const handleRemoveTask = (itemId) => {
    setEditingItems(prev => {
      const filtered = prev.filter(item => item.id !== itemId);
      // Ensure we don't leave the list completely empty of rows
      if (filtered.length === 0) {
        filtered.push({ id: generateUniqueId('item-temp'), text: '', completed: false });
      }
      return filtered;
    });
  };

  const handleAddNewTaskRow = () => {
    setEditingItems(prev => [
      ...prev,
      { id: generateUniqueId('item-temp'), text: '', completed: false }
    ]);
  };

  // Quick Add input handlers
  const handleQuickAddSubmit = () => {
    const text = quickAddText.trim();
    if (!text) {
      // If quick add is clicked empty, just add a blank row
      handleAddNewTaskRow();
      return;
    }

    setEditingItems(prev => {
      // Filter out any trailing blank items before appending quick added element
      const cleaned = prev.filter(item => item.text.trim() !== '');
      cleaned.push({
        id: generateUniqueId('item-quick'),
        text: text,
        completed: false
      });
      // Append a blank row at the very end to keep the placeholder item
      cleaned.push({
        id: generateUniqueId('item-temp'),
        text: '',
        completed: false
      });
      return cleaned;
    });
    setQuickAddText('');
  };

  // Suggestions chips
  const handleSelectSuggestionChip = (chipName) => {
    setEditingTitle(chipName);
    // Assign specific categories for visuals
    let category = 'lavoro';
    if (chipName === 'Spesa') category = 'spesa';
    else if (chipName === 'Compere' || chipName === 'Allenamento') category = 'compere';
    else if (chipName === 'Viaggi') category = 'compere';
    
    setEditingCategory(category);
  };

  // Save the list (matches Stitch visual transition)
  const handleSaveList = () => {
    const title = editingTitle.trim();
    if (!title) {
      alert('Inserisci un nome per la lista');
      return;
    }

    // Filter out trailing/empty temporary items
    const finalItems = editingItems
      .filter(item => item.text.trim() !== '')
      .map(item => ({
        id: item.id.startsWith('item-temp') ? generateUniqueId('item') : item.id,
        text: item.text.trim(),
        completed: item.completed
      }));

    setSaveButtonText('Salva...');

    setTimeout(() => {
      setSaveButtonText('Fatto!');
      
      setTimeout(() => {
        if (selectedListId) {
          // Editing existing list
          setLists(prev => prev.map(l => 
            l.id === selectedListId 
              ? { ...l, title, category: editingCategory, items: finalItems } 
              : l
          ));
        } else {
          // Creating new list
          const newList = {
            id: generateUniqueId('list'),
            title,
            category: editingCategory,
            items: finalItems
          };
          setLists(prev => [...prev, newList]);
        }
        
        setCurrentView('home');
        setSelectedListId(null);
        setEditingTitle('');
        setEditingItems([]);
      }, 500);
    }, 600);
  };

  // Filtering lists by search query
  const filteredLists = lists.filter(list => 
    list.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MobileContainer>
      {/* 1. Header (Static/Fixed inside Mobile frame, outside scroll area) */}
      <TopAppBar 
        view={currentView}
        title={currentView === 'home' ? 'Le mie Liste' : (editingTitle || 'Nuova Lista')}
        onBack={() => setCurrentView('home')}
        onSave={handleSaveList}
        saveText={saveButtonText}
        onMenuClick={() => alert("Menu di navigazione (Stitch Shell Adherence)")}
        onProfileClick={() => alert("Profilo utente")}
      />

      {/* 2. Scrollable Body Area */}
      <div className="todo-content-scroll">
        {currentView === 'home' ? (
          <div className="pt-3">
            {/* Home Welcome Banner */}
            <WelcomeCard activeListsCount={lists.length} />

            {/* List Cards Group */}
            <div className="todo-list-container">
              {filteredLists.length > 0 ? (
                filteredLists.map((list) => (
                  <ListItem
                    key={list.id}
                    title={list.title}
                    items={list.items}
                    category={list.category}
                    onClick={() => handleOpenList(list)}
                  />
                ))
              ) : (
                <div className="text-center py-4 text-muted">
                  Nessuna lista trovata.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="pt-3">
            {/* Edit / New List Name Input Section */}
            <section className="todo-name-section">
              <div className="todo-name-input-wrapper">
                <input
                  type="text"
                  className="todo-name-input"
                  placeholder="Nome Lista"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  autoFocus
                />
                <div className="todo-name-line" />
              </div>
              <p className="todo-name-subtitle todo-label-md">
                Assegna un titolo chiaro per organizzare le tue attività.
              </p>
            </section>

            {/* Interactive Dynamic Task List */}
            <section className="todo-task-section">
              {editingItems.map((item) => (
                <TaskRow
                  key={item.id}
                  text={item.text}
                  completed={item.completed}
                  placeholder={item.id.includes('temp') ? "Aggiungi un elemento..." : "Elemento della lista"}
                  onTextChange={(newVal) => handleTaskTextChange(item.id, newVal)}
                  onToggleComplete={() => handleToggleTaskComplete(item.id)}
                  onRemove={() => handleRemoveTask(item.id)}
                  onEnterPress={handleAddNewTaskRow}
                />
              ))}
            </section>

            {/* Suggestions panel */}
            <Suggestions onSelectChip={handleSelectSuggestionChip} />

            {/* Ambient Background Blur Flares */}
            <div className="todo-flares-container">
              <div className="todo-flare-left" />
              <div className="todo-flare-right" />
            </div>
          </div>
        )}
      </div>

      {/* 3. Bottom Contextual / Search Bar Area (Fixed, overlays content) */}
      {currentView === 'home' ? (
        <BottomSearchBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onFabClick={handleCreateNewList}
        />
      ) : (
        <div className="todo-bottom-container">
          <div className="todo-bottom-edit-bar">
            <span className="material-symbols-outlined todo-quick-add-icon">
              edit
            </span>
            <input 
              type="text" 
              className="todo-quick-add-input" 
              placeholder="Inserimento rapido..." 
              value={quickAddText}
              onChange={(e) => setQuickAddText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleQuickAddSubmit()}
            />
            <button 
              type="button" 
              className="todo-quick-add-btn"
              onClick={handleQuickAddSubmit}
              aria-label="Aggiungi elemento rapido"
            >
              <span className="material-symbols-outlined">
                add
              </span>
            </button>
          </div>
        </div>
      )}
    </MobileContainer>
  );
}
