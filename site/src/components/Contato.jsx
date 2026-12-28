import { useState } from 'react';
import { CONTACT_TABS, CONTATO_EMAIL, EMAIL_RE, FAQS } from '../data.js';
import { SectionHead } from './Cards.jsx';
import { ArrowRight } from './icons.jsx';

// Messages go by e-mail through FormSubmit (formsubmit.co), which needs no
// server of our own. The first message sent to a new address makes FormSubmit
// mail that address a confirmation link; nothing is delivered until it is clicked.
// The sender's address must be in a field named "email": that is the one
// FormSubmit puts in Reply-To (it ignores _replyto on AJAX posts).
async function enviar(form, assunto) {
  const dados = Object.fromEntries(new FormData(form));
  if (dados._honey) return; // filled in only by spam bots
  const resp = await fetch(`https://formsubmit.co/ajax/${CONTATO_EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...dados,
      _subject: `Site Falando em Cultura: ${assunto} (${dados.Nome})`,
      _replyto: dados.email,
      _template: 'table',
      _captcha: 'false',
    }),
  });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok || String(json.success) !== 'true') throw new Error(json.message || `HTTP ${resp.status}`);
}

const Field = ({ label, children }) => (
  <label className="field">
    <span>{label}</span>
    {children}
  </label>
);

export function ContatoPage({ initialTab = 'divulgue' }) {
  const [tab, setTab] = useState(initialTab);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [err, setErr] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [falha, setFalha] = useState(''); // FormSubmit's reason, shown under the error

  const current = CONTACT_TABS.find((c) => c.k === tab) || CONTACT_TABS[0];

  const submit = (e) => {
    e.preventDefault();
    if (sending) return;
    if (!nome.trim() || !EMAIL_RE.test(email)) return setErr(true);
    setSending(true);
    setFalha('');
    enviar(e.currentTarget, current.t)
      .then(() => setSent(true))
      .catch((er) => {
        console.error('Falha ao enviar o formulário', er);
        setFalha(er.message || 'erro desconhecido');
      })
      .finally(() => setSending(false));
  };

  return (
    <section className="wrap page">
      <SectionHead as="h1">Contato</SectionHead>
      <p className="page__intro">Bora conversar? Escolhe o assunto e manda sua mensagem.</p>

      <div className="contato">
        <div role="radiogroup" aria-label="Assunto" className="ctabs">
          {CONTACT_TABS.map((ct) => (
            <button key={ct.k} type="button" role="radio" aria-checked={tab === ct.k} className="ctab" onClick={() => { setTab(ct.k); setErr(false); setFalha(''); }}>
              <b>{ct.t}</b>
              <span>{ct.d}</span>
            </button>
          ))}
        </div>

        <div className="form-card">
          {!sent ? (
            <form className="form" onSubmit={submit} noValidate>
              <h2 className="form__title">{current.title}</h2>
              <input type="hidden" name="Assunto do formulário" value={current.t} />
              <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="form__row">
                <Field label="Seu nome *">
                  <input type="text" name="Nome" autoComplete="name" value={nome} aria-invalid={err && !nome.trim()} onChange={(e) => { setNome(e.target.value); setErr(false); }} />
                </Field>
                <Field label="E-mail *">
                  <input type="email" name="email" autoComplete="email" value={email} aria-invalid={err && !EMAIL_RE.test(email)} onChange={(e) => { setEmail(e.target.value); setErr(false); }} />
                </Field>
              </div>

              {tab === 'divulgue' && (
                <div className="form__row">
                  <Field label="Nome do evento"><input type="text" name="Evento" placeholder="Ex.: Sarau Cultural" /></Field>
                  <Field label="Data"><input type="date" name="Data do evento" /></Field>
                  <Field label="Cidade"><input type="text" name="Cidade" placeholder="Ex.: Porto Alegre" /></Field>
                  <Field label="Linguagem">
                    <select name="Linguagem">
                      <option>Teatro &amp; Dança</option>
                      <option>Música &amp; Shows</option>
                      <option>Festival</option>
                      <option>Artes Visuais</option>
                      <option>Cinema &amp; Audiovisual</option>
                      <option>Drag &amp; Diversidade</option>
                    </select>
                  </Field>
                </div>
              )}
              {tab === 'anuncie' && (
                <div className="form__row">
                  <Field label="Empresa ou marca"><input type="text" name="Empresa ou marca" placeholder="Ex.: Café do Teatro" /></Field>
                  <Field label="Interesse">
                    <select name="Interesse">
                      <option>Receber o mídia kit</option>
                      <option>Conteúdo patrocinado</option>
                      <option>Cobertura de evento</option>
                      <option>Apoio institucional</option>
                    </select>
                  </Field>
                </div>
              )}
              {tab === 'contato' && (
                <Field label="Assunto"><input type="text" name="Assunto" placeholder="Sobre o que você quer falar?" /></Field>
              )}

              <Field label="Mensagem">
                <textarea name="Mensagem" rows={4} placeholder={current.ph} />
              </Field>
              {err && (
                <div role="alert" className="form__error">Ops, falta seu nome ou o e-mail tá esquisito.</div>
              )}
              {falha && (
                <div role="alert" className="form__error">
                  {/activat/i.test(falha)
                    ? `O formulário ainda está esperando ativação: confira o e-mail ${CONTATO_EMAIL} (inclusive o spam).`
                    : 'Não deu pra enviar agora. Tenta de novo em instantes ou escreve direto pra '}
                  {!/activat/i.test(falha) && <a href={`mailto:${CONTATO_EMAIL}`}>{CONTATO_EMAIL}</a>}
                  <small className="form__detail">Resposta do serviço de e-mail: {falha}</small>
                </div>
              )}
              <div className="form__foot">
                <span>* Campos obrigatórios. A gente responde em até 2 dias úteis.</span>
                <button type="submit" className="btn btn--dark" disabled={sending}>
                  {sending ? 'Enviando…' : 'Enviar'} <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <div role="status" className="form-sent">
              <h2 className="form__title">Recebido!</h2>
              <p>A gente responde em até 2 dias úteis.</p>
              <button type="button" className="btn btn--outline" onClick={() => { setSent(false); setNome(''); setEmail(''); }}>
                Enviar outra mensagem
              </button>
            </div>
          )}
        </div>
      </div>

      <Faq />
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div id="faq" className="faq">
      <SectionHead>Dúvidas</SectionHead>
      <div className="faq__list">
        {FAQS.map((q, k) => {
          const isOpen = open === k;
          return (
            <div key={q.q} className={'faq__item' + (isOpen ? ' faq__item--open' : '')}>
              <button type="button" className="faq__q" aria-expanded={isOpen} aria-controls={`faq-a-${k}`} onClick={() => setOpen(isOpen ? null : k)}>
                <span>{q.q}</span>
                <span className="faq__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <p id={`faq-a-${k}`} className="faq__a">{q.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
