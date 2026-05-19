
/**
 * MobileContainer component wraps the entire application,
 * providing a realistic mobile phone simulation frame on desktop screens
 * and taking the full screen on mobile devices.
 */
export default function MobileContainer({ children }) {
  return (
    <div className="todo-mobile-frame">
      {children}
    </div>
  );
}
