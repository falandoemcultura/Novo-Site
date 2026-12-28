import { useEffect, useMemo, useRef, useState } from 'react';
import { SECTIONS, secaoDaUrl, secaoUrl } from '../data.js';
import { useContent } from '../content.js';
import { SectionHead } from './Cards.jsx';
import { SearchIcon } from './icons.jsx';

// Ignora acentos e maiúsculas: "producao" encontra "Produção".
const norm = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

function lerHash() {
  const p = new URLSearchParams(window.location.hash.split('?')[1] || '');
  return { q: p.get('q') || '', secao: secaoDaUrl(p.get('secao') || ''), cat: p.get('cat') || '' };
}

function gravarHash({ q, secao, cat }) {
  const p = new URLSearchParams();
  if (q) p.set('q', q);
  if (secao) p.set('secao', secaoUrl(secao));
  if (cat) p.set('cat', cat);
  const s = p.toString();
  history.replaceState(null, '', `#/busca${s ? `?${s}` : ''}`);
}

export function BuscaPage() {
  const { posts } = useContent();
  const inicial = useMemo(lerHash, []);
  const [q, setQ] = useState(inicial.q);
  const [secao, setSecao] = useState(inicial.secao);
  const [cat, setCat] = useState(inicial.cat);
  const campo = useRef(null);

  useEffect(() => campo.current?.focus(), []);
  useEffect(() => gravarHash({ q, secao, cat }), [q, secao, cat]);

  // Todos os textos publicados, do mais recente para o mais antigo.
  const todos = useMemo(
    () =>
      Object.entries(posts)
        .flatMap(([s, items]) =>
          items.map((item, ordem) => ({
            ...item,
            secao: s,
            ordem,
            texto: norm([item.t, item.resumo, item.body, item.cat, item.local, item.autor].join(' ')),
          })),
        )
        .sort((a, b) => (a.iso && b.iso ? b.iso.localeCompare(a.iso) : a.ordem - b.ordem)),
    [posts],
  );

  const daSecao = secao ? todos.filter((i) => i.secao === secao) : todos;
  const categorias = [...new Set(daSecao.map((i) => i.cat).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const termos = norm(q).split(/\s+/).filter(Boolean);
  const resultados = daSecao.filter((i) => (!cat || i.cat === cat) && termos.every((t) => i.texto.includes(t)));
  const filtrando = termos.length || secao || cat;

  return (
    <section className="wrap page busca">
      <SectionHead as="h1">Buscar</SectionHead>
      <p className="page__intro">Procure por palavra, artista, lugar ou categoria, em Notícias, Coberturas e Fala aí Produção.</p>

      <form className="busca__form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="busca__campo">
          <SearchIcon size={20} />
          <span className="sr-only">Buscar no site</span>
          <input ref={campo} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: teatro, Porto Alegre, festival…" />
        </label>
      </form>

      <div className="busca__filtros" role="group" aria-label="Filtrar por seção">
        {[['', 'Tudo'], ...Object.entries(SECTIONS).map(([k, s]) => [k, s.title])].map(([k, label]) => (
          <button
            key={k || 'tudo'}
            type="button"
            className="chip"
            aria-pressed={secao === k}
            onClick={() => {
              setSecao(k);
              setCat('');
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {categorias.length > 1 && (
        <div className="busca__filtros busca__filtros--cat" role="group" aria-label="Filtrar por categoria">
          {categorias.map((c) => (
            <button key={c} type="button" className="chip chip--leve" aria-pressed={cat === c} onClick={() => setCat(cat === c ? '' : c)}>
              {c}
            </button>
          ))}
        </div>
      )}

      <p className="busca__conta" aria-live="polite">
        {filtrando
          ? `${resultados.length} ${resultados.length === 1 ? 'resultado' : 'resultados'}`
          : `${todos.length} textos publicados`}
      </p>

      {resultados.length ? (
        <ul className="busca__lista">
          {resultados.map((i) => (
            <li key={`${i.secao}/${i.id}`}>
              <a className={i.img ? 'bres bres--img' : 'bres'} href={`#/${secaoUrl(i.secao)}/${i.id}`}>
                {i.img && <img src={i.img} alt="" loading="lazy" />}
                <span className="bres__texto">
                  <small className="bres__meta">
                    {SECTIONS[i.secao].title}
                    {i.cat && ` · ${i.cat}`}
                    {i.data && ` · ${i.data}`}
                  </small>
                  <b>{i.t}</b>
                  {i.resumo && <span>{i.resumo}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">Nada encontrado. Tente outra palavra ou limpe os filtros.</p>
      )}
    </section>
  );
}
