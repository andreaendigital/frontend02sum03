function Header({ onHome }) {
  return (
    <header className="app-header" data-testid="app-header">
      <div className="header-content">
        <div className="header-logo" onClick={onHome} style={{ cursor: "pointer" }}>
          <span className="logo-icon" aria-hidden="true">💪</span>
          <h1 className="header-title">WorkoutTracker</h1>
        </div>
        <nav className="header-nav">
          <button className="nav-btn" onClick={onHome} data-testid="nav-home">
            Inicio
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
