
/**
 * WelcomeCard renders the atmospheric banner on the home screen.
 * It shows a clean minimalist image backdrop and states the number of active lists.
 */
export default function WelcomeCard({ activeListsCount = 0 }) {
  const welcomeImgSrc = "https://lh3.googleusercontent.com/aida-public/AB6AXuCRj8fdf6OfqDN7sHRhG77vIgSjVCptGzP5RKGBwRUfFzpdL87ITD1qrYFyrke9DFRwLMWF3riv3AhCPvCfoIO7tVSrugyCERFC2UvJIvdyEMSpbiWk2YjRW9XvKj2GZuioBWPCA_KlGx6ascuWSEVSmyQLHiN8Lew_a3yxFJUmIXdt7AyCJtA2YYBt12TmLI_th8sYmzH9_jBJ3Sk_Bm33TG3CquqjayBjr-pGDAfOiiRu9CSSYBkP5iTOp9lYAJik2d7w24qs6Ual";

  const getActiveListsText = (count) => {
    if (count === 0) return "Nessuna lista attiva oggi";
    if (count === 1) return "1 lista attiva oggi";
    return `${count} liste attive oggi`;
  };

  return (
    <section className="todo-welcome-card">
      <div className="todo-welcome-image-overlay">
        <img 
          className="todo-welcome-image" 
          src={welcomeImgSrc} 
          alt="Scrivania minimalista bianca e calma" 
        />
      </div>
      <div className="todo-welcome-content">
        <h2 className="todo-headline-lg todo-welcome-title">
          Organizza la tua giornata
        </h2>
        <p className="todo-label-md todo-welcome-subtitle">
          {getActiveListsText(activeListsCount)}
        </p>
      </div>
    </section>
  );
}
