import { secaoUrl } from '../data.js';
import { ArrowRight, StarIcon } from './icons.jsx';

export function SectionHead({ as: H = 'h2', children, sub, more }) {
  return (
    <div className="shead">
      <div className="shead__text">
        <H className="shead__title">{children}</H>
        {sub && <p className="shead__sub">{sub}</p>}
      </div>
      {more}
    </div>
  );
}

export function MoreLink({ href, children }) {
  return (
    <a className="more" href={href}>
      {children}
      <ArrowRight />
    </a>
  );
}

// The score is a quick reference, not the headline: kept small on purpose.
export function Nota({ nota }) {
  return (
    <div className="nota" aria-label={`Nota ${String(nota).replace('.', ',')} de 5`}>
      <StarIcon size={16} />
      <span>{nota.toLocaleString('pt-BR')}</span>
    </div>
  );
}

export function NewsCard({ item }) {
  return (
    <article className="ncard">
      <a className="ncard__link" href={`#/noticias/${item.id}`}>
        <span className="ncard__media">
          {item.img && <img src={item.img} alt="" loading="lazy" />}
          <span className="pill">{item.d}</span>
        </span>
        <span className="ncard__title">{item.t}</span>
      </a>
    </article>
  );
}

// Image + text row used by Coberturas (with a score) and Fala aí Produção.
export function FeatureRow({ item, section }) {
  const href = `#/${secaoUrl(section)}/${item.id}`;
  return (
    <article className="frow">
      <a className="frow__media" href={href} aria-label={item.t} tabIndex={-1}>
        {item.img && <img src={item.img} alt="" loading="lazy" />}
      </a>
      <div className="frow__body">
        <h3 className="frow__title">
          <a href={href}>{item.t}</a>
        </h3>
        <p className="frow__text">{item.resumo}</p>
        {item.nota != null && <Nota nota={item.nota} />}
        <MoreLink href={href}>Ler mais</MoreLink>
      </div>
    </article>
  );
}

export function EventRow({ e, detailed }) {
  return (
    <li className="erow">
      <span className="erow__date">
        <b>{e.d}</b>
        <small>{e.m}</small>
      </span>
      <span className="erow__text">
        {e.t} – {e.cidade}
        {detailed && <small>{e.acao}</small>}
      </span>
    </li>
  );
}
