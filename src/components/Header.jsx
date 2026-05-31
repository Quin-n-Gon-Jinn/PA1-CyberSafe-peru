import { useState } from 'react';

const navItems = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#amenazas', label: 'Amenazas' },
  { href: '#herramientas', label: 'Herramientas' },
  { href: '#consejos', label: 'Consejos' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header({ isDarkMode, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navegación principal">
        <a className="brand" href="#inicio" onClick={closeMenu}>
          <span className="brand__icon" aria-hidden="true">🛡️</span>
          <span>
            <strong>CyberSafe</strong>
            <small>Perú</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Abrir o cerrar menú"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${isMenuOpen ? 'nav-panel--open' : ''}`}>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button className="theme-toggle" type="button" onClick={onToggleTheme}>
            <span aria-hidden="true">{isDarkMode ? '☀️' : '🌙'}</span>
            {isDarkMode ? 'Modo claro' : 'Modo oscuro'}
          </button>
        </div>
      </nav>
    </header>
  );
}
