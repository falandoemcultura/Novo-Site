// Registered Falando em Cultura logo (head + balloon). Only the home page shows
// the full mark, large; inner pages show the same mark small in the header.
export function HeroLogo() {
  return <img className="brandmark" src="/assets/logo-falando-em-cultura.webp" width="640" height="383" alt="Falando em Cultura" />;
}

export function Tagline() {
  return (
    <p className="tagline">
      Análise e Cobertura Cultural sob uma perspectiva{' '}
      <span className="tagline__hl">
        nada convencional.
        <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3 10C60 3 140 2 197 6" fill="none" stroke="var(--magenta)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
    </p>
  );
}
