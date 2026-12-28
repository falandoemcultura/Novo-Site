import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { SECTIONS, secaoDaUrl, secaoUrl } from './data.js';
import { Header } from './components/Header.jsx';
import { Home } from './components/Home.jsx';
import { AgendaPage, ArticlePage, CoberturasPage, EnsaiosPage, NoticiasPage, ParceirosPage, SobrePage } from './components/Pages.jsx';
import { BuscaPage } from './components/Busca.jsx';
import { ContatoPage } from './components/Contato.jsx';
import { Footer } from './components/Footer.jsx';
import { ContentContext, FALLBACK, loadContent } from './content.js';

const AdminPage = lazy(() => import('./components/Admin.jsx'));

const PAGES = {
  noticias: NoticiasPage,
  coberturas: CoberturasPage,
  'pra-ler-com-calma': EnsaiosPage,
  agenda: AgendaPage,
  parceiros: ParceirosPage,
  sobre: SobrePage,
  busca: BuscaPage,
};

// Hash routes: "#/<page>", "#/<section>/<text id>" and "#/contato/<tab>";
// anything else is the home page.
function parseRoute(hash) {
  const m = hash.match(/^#\/([\w-]+)(?:\/([\w-]+))?/);
  if (m && m[1] !== secaoUrl(m[1])) {
    // Old address of a renamed section: move it to the new one.
    hash = `#/${secaoUrl(m[1])}${hash.slice(m[1].length + 2)}`;
    history.replaceState(null, '', hash);
  } else if (m && m[1] !== secaoDaUrl(m[1])) {
    m[1] = secaoDaUrl(m[1]);
  }
  if (m && (PAGES[m[1]] || m[1] === 'contato' || m[1] === 'admin')) return { page: m[1], sub: m[2], hash };
  return { page: 'home', hash };
}

function renderPage({ page, sub }) {
  if (page === 'home') return <Home />;
  if (page === 'admin') return <Suspense fallback={<p className="wrap page">Carregando…</p>}><AdminPage /></Suspense>;
  if (page === 'contato') return <ContatoPage key={sub} initialTab={sub || 'divulgue'} />;
  if (sub && SECTIONS[page]) return <ArticlePage section={page} id={sub} />;
  const PageComponent = PAGES[page];
  return <PageComponent />;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  const [content, setContent] = useState(null);

  const reload = useCallback(() => {
    loadContent()
      .then(setContent)
      .catch((err) => {
        console.error('Falha ao carregar conteúdo do banco; usando conteúdo de reserva.', err);
        setContent((c) => c || FALLBACK);
      });
  }, []);
  useEffect(reload, [reload]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  // Each page starts at the top; a plain "#section" hash scrolls to it on home.
  useLayoutEffect(() => {
    const id = route.page === 'home' && !route.hash.startsWith('#/') ? route.hash.slice(1) : '';
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route.page, route.hash, !content]);

  return (
    <>
      <Header page={route.page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        {content || route.page === 'admin' ? (
          <ContentContext.Provider value={{ ...(content || FALLBACK), reload }}>{renderPage(route)}</ContentContext.Provider>
        ) : (
          <p className="wrap page loading" aria-live="polite">Carregando…</p>
        )}
      </main>
      <Footer />
    </>
  );
}
