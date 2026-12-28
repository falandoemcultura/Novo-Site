import { NAV, SOCIAL, secaoUrl } from '../data.js';
import { SearchIcon, SocialLinks } from './icons.jsx';

export function Header({ page, menuOpen, setMenuOpen }) {
  const isHome = page === 'home';
  return (
    <header className="header">
      <div className="header__bar">
        <div className="header__home">
          {!isHome && (
            <a href="#/" aria-label="Falando em Cultura — início">
              <img src="/assets/logo-falando-em-cultura.webp" width="640" height="383" alt="Falando em Cultura" />
            </a>
          )}
        </div>
        <nav className="nav" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={`#/${secaoUrl(page)}` === n.href ? 'page' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header__end">
          <span className="header__divider" aria-hidden="true" />
          <a className="header__search" href="#/busca" aria-label="Buscar" aria-current={page === 'busca' ? 'page' : undefined}>
            <SearchIcon size={26} />
          </a>
          <SocialLinks links={SOCIAL} size={28} />
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="menu-mobile" className="mnav" aria-label="Menu">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#/busca" onClick={() => setMenuOpen(false)}>
            Buscar
          </a>
        </nav>
      )}
    </header>
  );
}
