export default function Navbar({ darkMode, onToggleDark }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        {/* Professional SVG Logo - Abstract 3 lines like Notion */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="28" height="28" rx="8" fill="url(#logoGrad)"/>
          <rect x="7" y="8" width="14" height="2.5" rx="1.25" fill="white"/>
          <rect x="7" y="12.75" width="10" height="2.5" rx="1.25" fill="rgba(255,255,255,0.7)"/>
          <rect x="7" y="17.5" width="7" height="2.5" rx="1.25" fill="rgba(255,255,255,0.4)"/>
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#667eea"/>
              <stop offset="100%" stopColor="#764ba2"/>
            </linearGradient>
          </defs>
        </svg>
        <span>Taskify</span>
      </div>
      <button
        className="theme-btn"
        onClick={onToggleDark}
        title="Toggle dark mode"
        aria-label="Toggle dark mode"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </nav>
  );
}