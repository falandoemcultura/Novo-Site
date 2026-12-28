import { PARCERIA_FORMATOS, SECTIONS, secaoUrl } from '../data.js';
import { useContent } from '../content.js';
import { EventRow, FeatureRow, Nota, NewsCard, SectionHead } from './Cards.jsx';
import { ArrowRight, ExternalIcon } from './icons.jsx';

function Page({ title, intro, children }) {
  return (
    <section className="wrap page">
      <SectionHead as="h1">{title}</SectionHead>
      {intro && <p className="page__intro">{intro}</p>}
      {children}
    </section>
  );
}

export function NoticiasPage() {
  const { posts } = useContent();
  return (
    <Page title="Notícias" intro="O que está acontecendo na cena cultural.">
      <div className="ngrid">
        {posts.noticias.map((n) => (
          <NewsCard key={n.id} item={n} />
        ))}
      </div>
    </Page>
  );
}

export function CoberturasPage() {
  const { posts } = useContent();
  return (
    <Page title="Coberturas" intro="Críticas com nota de quem estava lá na plateia.">
      <div className="rows">
        {posts.coberturas.map((c) => (
          <FeatureRow key={c.id} item={c} section="coberturas" />
        ))}
      </div>
    </Page>
  );
}

export function EnsaiosPage() {
  const { posts } = useContent();
  return (
    <Page title="Fala aí Produção" intro="Análises sem nota: opinião mais longa, com contexto e tempo pra pensar.">
      <div className="rows">
        {posts['pra-ler-com-calma'].map((e) => (
          <FeatureRow key={e.id} item={e} section="pra-ler-com-calma" />
        ))}
      </div>
    </Page>
  );
}

// One text on its own page, with its own URL (#/<section>/<id>) to share.
export function ArticlePage({ section, id }) {
  const { posts } = useContent();
  const { title } = SECTIONS[section];
  const item = posts[section].find((i) => i.id === id);
  const back = (
    <a className="back" href={`#/${secaoUrl(section)}`}>
      ← Voltar para {title}
    </a>
  );
  if (!item) {
    return (
      <section className="wrap page">
        {back}
        <p className="page__intro">Não encontramos esse texto.</p>
      </section>
    );
  }
  const eyebrow = item.cat || title;
  return (
    <article className="wrap page article">
      {back}
      <span className="pill pill--inline">{eyebrow}</span>
      <h1 className="article__title">{item.t}</h1>
      <p className="article__meta">
        Por {item.autor} · {item.data}
        {item.local && <> · {item.local}</>}
      </p>
      {item.nota != null && <Nota nota={item.nota} />}
      {item.img && <img className="article__img" src={item.img} alt="" />}
      <div className="article__body">
        {String(item.body || '')
          .split(/\n\s*\n/)
          .filter((p) => p.trim())
          .map((p, k) => (
            <p key={k}>{p.trim()}</p>
          ))}
      </div>
    </article>
  );
}

export function AgendaPage() {
  const { eventos } = useContent();
  return (
    <Page title="Agenda" intro="Onde estaremos: confira por onde o Falando em Cultura vai circular.">
      <ul className="agenda__list agenda__list--page">
        {eventos.map((e) => (
          <EventRow key={e.id} e={e} detailed />
        ))}
        {!eventos.length && <li className="empty">Novas datas em breve.</li>}
      </ul>
    </Page>
  );
}

function Parceiro({ p }) {
  const body = (
    <>
      <span className="partner__logo">{p.logo ? <img src={p.logo} alt={p.nome} /> : <b>{p.nome}</b>}</span>
      {p.texto && <span className="partner__text">{p.texto}</span>}
      {p.url && (
        <span className="partner__link">
          Conhecer <ExternalIcon />
        </span>
      )}
    </>
  );
  return p.url ? (
    <a className="partner" href={p.url} target="_blank" rel="noopener">
      {body}
    </a>
  ) : (
    <div className="partner">{body}</div>
  );
}

export function ParceirosPage() {
  const { parceiros } = useContent();
  return (
    <Page title="Parceiros" intro="Quem faz cultura com a gente.">
      <div className="partners">
        {parceiros.map((p) => (
          <Parceiro key={p.id} p={p} />
        ))}
      </div>

      <SectionHead sub="A gente fala com quem vai ao teatro, ao show, à exposição e à festa. Se a sua marca também vive de cultura, tem lugar pra ela aqui.">
        Seja parceiro
      </SectionHead>
      <div className="fcards">
        {PARCERIA_FORMATOS.map((f, k) => (
          <div key={f.t} className="fcard">
            <span className="fcard__n">{k + 1}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </div>
        ))}
      </div>
      <div className="btn-row">
        <a className="btn btn--dark" href="#/contato/anuncie">
          Quero anunciar <ArrowRight size={16} />
        </a>
        <a className="btn btn--outline" href="#/contato/anuncie">
          Pedir mídia kit
        </a>
      </div>
    </Page>
  );
}

export function SobrePage() {
  return (
    <Page title="Sobre o projeto">
      <div className="sobre">
        <img className="sobre__img" src="/assets/balao.webp" width="360" height="243" alt="" />
        <div className="sobre__text">
          <p className="sobre__quote">
            A gente acredita que <mark>cultura boa</mark> é cultura <em>comentada</em>.
          </p>
          <p>
            Com uma perspectiva livre, crítica e nada convencional, o Falando em Cultura acompanha o que acontece nos palcos, nas telas, nas exposições e nos
            espaços onde a arte e a cultura ganham vida. Vamos além do espetáculo: observamos, vivenciamos e compartilhamos nossas impressões, sem jargões,
            fórmulas prontas ou olhares engessados. Porque, para nós, cultura é algo que se vive, comenta e compartilha.
          </p>
        </div>
      </div>
    </Page>
  );
}
