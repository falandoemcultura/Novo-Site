import { useContent } from '../content.js';
import { EventRow, FeatureRow, MoreLink, NewsCard, SectionHead } from './Cards.jsx';
import { HeroLogo, Tagline } from './HeroLogo.jsx';
import { CalendarIcon, ArrowRight } from './icons.jsx';

export function Home() {
  const { posts, eventos } = useContent();
  const cobertura = posts.coberturas[0];
  const ensaio = posts['pra-ler-com-calma'][0];
  return (
    <>
      <section className="hero wrap" aria-label="Falando em Cultura">
        <HeroLogo />
        <Tagline />
      </section>

      <section id="noticias" className="wrap block">
        <SectionHead more={<MoreLink href="#/noticias">Ver mais notícias</MoreLink>}>Notícias</SectionHead>
        <div className="ngrid">
          {posts.noticias.slice(0, 3).map((n) => (
            <NewsCard key={n.id} item={n} />
          ))}
        </div>
      </section>

      {/* Reviews and opinion carry the same weight on the home page. */}
      <section className="wrap block duo">
        <div id="coberturas" className="duo__col">
          <SectionHead sub="Críticas com nota de quem estava lá na plateia.">Últimas coberturas</SectionHead>
          {cobertura ? <FeatureRow item={cobertura} section="coberturas" /> : <p className="empty">Em breve.</p>}
        </div>
        <div id="pra-ler-com-calma" className="duo__col duo__col--right">
          <SectionHead sub="Análises sem nota, com contexto e tempo pra pensar.">Fala aí Produção</SectionHead>
          {ensaio ? <FeatureRow item={ensaio} section="pra-ler-com-calma" /> : <p className="empty">Em breve.</p>}
        </div>
      </section>

      <section id="agenda" className="wrap block">
        <div className="agenda">
          <div className="agenda__art" aria-hidden="true">
            <CalendarIcon />
            <svg className="agenda__sparks" viewBox="0 0 60 60">
              <g stroke="var(--yellow)" strokeWidth="6" strokeLinecap="round">
                <path d="M10 26L24 6" />
                <path d="M22 36L50 28" />
                <path d="M24 48L44 54" />
              </g>
            </svg>
          </div>
          <div className="agenda__intro">
            <h2 className="shead__title">Agenda</h2>
            <p className="agenda__q">Onde estaremos?</p>
            <p className="agenda__text">Confira por onde o Falando em Cultura vai circular.</p>
          </div>
          <ul className="agenda__list">
            {eventos.slice(0, 3).map((e) => (
              <EventRow key={e.id} e={e} />
            ))}
            {!eventos.length && <li className="empty">Novas datas em breve.</li>}
          </ul>
          <a className="btn btn--outline agenda__cta" href="#/agenda">
            Saiba mais <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
