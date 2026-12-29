import { SOCIAL } from '../data.js';
import { ExternalIcon, MusicIcon, SocialLinks } from './icons.jsx';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap band">
        <div className="band__brand">
          <h2 className="shead__title">Falando em Cultura</h2>
          <p>Análise e Cobertura Cultural sob uma perspectiva <em>nada convencional.</em></p>
        </div>
        <a className="band__item" href={SOCIAL.spotify} target="_blank" rel="noopener">
          <MusicIcon />
          <span>
            <b>Falando em Trilha</b>
            <small>
              Ouça nossa playlist no Spotify <ExternalIcon />
            </small>
          </span>
        </a>
        <SocialLinks links={SOCIAL} size={36} className="social band__social" />
      </div>
      <nav className="footer__links" aria-label="Rodapé">
        <a href="#/sobre">Sobre o projeto</a>
        <a href="#/parceiros">Parceiros</a>
        <a href="#/contato">Contato</a>
      </nav>
      <p className="footer__credit">
        Site desenvolvido pelo LabEx Ulbra ·{' '}
        <a href="https://www.instagram.com/labex.ulbra/" target="_blank" rel="noopener">
          @LabEx.ulbra
        </a>
      </p>
    </footer>
  );
}
