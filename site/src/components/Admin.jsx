import { useCallback, useEffect, useState } from 'react';
import { BUCKET, supabase } from '../lib/supabase.js';
import { useContent } from '../content.js';
import { SECTIONS, secaoUrl } from '../data.js';

const SECOES = Object.entries(SECTIONS).map(([value, s]) => ({ value, label: s.title }));
const hoje = () => new Date().toISOString().slice(0, 10);
const dataBR = (iso) => iso && iso.split('-').reverse().join('/');

export const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const TABELAS = {
  posts: {
    label: 'Textos',
    table: 'fec_posts',
    order: [['data', false], ['created_at', false]],
    novo: () => ({ secao: 'noticias', titulo: '', slug: '', resumo: '', corpo: '', imagem_url: '', categoria: '', local: '', nota: '', autor: 'Redação Falando em Cultura', data: hoje(), publicado: true }),
    titulo: (r) => r.titulo,
    detalhe: (r) => `${SECTIONS[r.secao]?.title} · ${dataBR(r.data)}${r.publicado ? '' : ' · rascunho'}`,
    link: (r) => `#/${secaoUrl(r.secao)}/${r.slug}`,
    filtro: { campo: 'secao', opcoes: SECOES },
    campos: [
      { k: 'secao', label: 'Seção', type: 'select', options: SECOES, required: true },
      { k: 'titulo', label: 'Título', required: true },
      { k: 'slug', label: 'Endereço (slug)', hint: 'Aparece no link do texto. Gerado a partir do título.', required: true, type: 'slug' },
      { k: 'resumo', label: 'Resumo', type: 'textarea', rows: 2, hint: 'Aparece no card de Coberturas e Fala aí Produção.' },
      { k: 'corpo', label: 'Texto completo', type: 'textarea', rows: 12, required: true, hint: 'Deixe uma linha em branco entre parágrafos.' },
      { k: 'imagem_url', label: 'Imagem', type: 'image', pasta: 'posts' },
      { k: 'categoria', label: 'Categoria', hint: 'Ex.: Música & Shows, Teatro & Dança, Análise · 6 min' },
      { k: 'local', label: 'Local', when: (v) => v.secao === 'coberturas' },
      { k: 'nota', label: 'Nota (0 a 5)', type: 'number', step: 0.5, min: 0, max: 5, when: (v) => v.secao === 'coberturas', hint: 'Só Coberturas têm nota.' },
      { k: 'autor', label: 'Autor', required: true },
      { k: 'data', label: 'Data', type: 'date', required: true },
      { k: 'publicado', label: 'Publicado no site', type: 'checkbox' },
    ],
    limpar: (v) => ({ ...v, nota: v.secao === 'coberturas' && v.nota !== '' && v.nota != null ? Number(v.nota) : null, local: v.secao === 'coberturas' ? v.local : null }),
  },
  eventos: {
    label: 'Agenda',
    table: 'fec_eventos',
    order: [['data', true]],
    novo: () => ({ data: hoje(), titulo: '', cidade: '', acao: '' }),
    titulo: (r) => r.titulo,
    detalhe: (r) => `${dataBR(r.data)} · ${r.cidade}${r.data < hoje() ? ' · já passou (não aparece no site)' : ''}`,
    campos: [
      { k: 'data', label: 'Data', type: 'date', required: true },
      { k: 'titulo', label: 'Evento', required: true },
      { k: 'cidade', label: 'Cidade', required: true, hint: 'Ex.: Porto Alegre/RS' },
      { k: 'acao', label: 'O que vamos fazer', hint: 'Ex.: Cobertura ao vivo nos stories' },
    ],
  },
  parceiros: {
    label: 'Parceiros',
    table: 'fec_parceiros',
    order: [['ordem', true], ['nome', true]],
    novo: () => ({ nome: '', logo_url: '', link: '', texto: '', ordem: 0 }),
    titulo: (r) => r.nome,
    detalhe: (r) => r.link || 'sem link',
    campos: [
      { k: 'nome', label: 'Nome', required: true },
      { k: 'logo_url', label: 'Logo', type: 'image', pasta: 'parceiros' },
      { k: 'link', label: 'Link (site ou Instagram)', type: 'url' },
      { k: 'texto', label: 'O que fazemos juntos', type: 'textarea', rows: 3 },
      { k: 'ordem', label: 'Ordem na página', type: 'number', step: 1, hint: 'Números menores aparecem primeiro.' },
    ],
    limpar: (v) => ({ ...v, ordem: Number(v.ordem) || 0 }),
  },
};

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const entrar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setErro('');
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    setEnviando(false);
    if (error) setErro(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message);
  };
  return (
    <form className="form form-card admin__login" onSubmit={entrar}>
      <h1 className="form__title">Entrar no painel</h1>
      <label className="field">
        E-mail
        <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="field">
        Senha
        <input type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
      </label>
      {erro && <p className="form__error" role="alert">{erro}</p>}
      <button className="btn btn--dark" disabled={enviando}>
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}

function ImageField({ value, onChange, pasta }) {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const enviar = async (file) => {
    if (!file) return;
    setEnviando(true);
    setErro('');
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const path = `${pasta}/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, '')) || 'imagem'}.${ext}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
    setEnviando(false);
    if (error) return setErro(`Não foi possível enviar: ${error.message}`);
    onChange(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
  };
  return (
    <div className={value ? "imgfield imgfield--com" : "imgfield"}>
      {value && <img src={value} alt="" />}
      <div className="imgfield__controls">
        <input type="file" accept="image/*" onChange={(e) => enviar(e.target.files[0])} disabled={enviando} />
        {enviando && <small>Enviando…</small>}
        <input type="url" placeholder="…ou cole o endereço de uma imagem" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        {erro && <small className="form__error">{erro}</small>}
      </div>
    </div>
  );
}

function Campo({ c, valor, set }) {
  const common = { value: valor ?? '', onChange: (e) => set(e.target.value), required: c.required };
  let input;
  if (c.type === 'textarea') input = <textarea rows={c.rows} {...common} />;
  else if (c.type === 'select')
    input = (
      <select {...common}>
        {c.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  else if (c.type === 'checkbox')
    return (
      <label className="field field--check">
        <input type="checkbox" checked={!!valor} onChange={(e) => set(e.target.checked)} /> {c.label}
      </label>
    );
  else if (c.type === 'image') input = <ImageField value={valor} onChange={set} pasta={c.pasta} />;
  else input = <input type={c.type === 'slug' ? 'text' : c.type || 'text'} step={c.step} min={c.min} max={c.max} pattern={c.type === 'slug' ? '[a-z0-9-]+' : undefined} {...common} />;
  return (
    <div className="field">
      <span>
        {c.label}
        {c.required && ' *'}
      </span>
      {input}
      {c.hint && <small className="field__hint">{c.hint}</small>}
    </div>
  );
}

function Editor({ cfg, inicial, onFechar, onSalvo }) {
  const [v, setV] = useState(inicial);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const slugManual = useState(!!inicial.id)[0];
  const set = (k) => (val) =>
    setV((old) => {
      const next = { ...old, [k]: val };
      if (k === 'titulo' && 'slug' in old && !slugManual) next.slug = slugify(val);
      return next;
    });
  const salvar = async (e) => {
    e.preventDefault();
    setSalvando(true);
    setErro('');
    const { id, created_at, ...dados } = cfg.limpar ? cfg.limpar(v) : v;
    for (const k of Object.keys(dados)) if (dados[k] === '') dados[k] = null;
    const q = id ? supabase.from(cfg.table).update(dados).eq('id', id) : supabase.from(cfg.table).insert(dados);
    const { error } = await q;
    setSalvando(false);
    if (error) return setErro(error.code === '23505' ? 'Já existe um texto com esse endereço (slug) nessa seção. Mude o slug.' : error.message);
    onSalvo();
  };
  return (
    <form className="form form-card admin__editor" onSubmit={salvar}>
      <div className="admin__bar">
        <h2 className="form__title">{inicial.id ? 'Editar' : 'Novo'}</h2>
        <button type="button" className="btn btn--outline" onClick={onFechar}>
          Cancelar
        </button>
      </div>
      {cfg.campos
        .filter((c) => !c.when || c.when(v))
        .map((c) => (
          <Campo key={c.k} c={c} valor={v[c.k]} set={set(c.k)} />
        ))}
      {erro && <p className="form__error" role="alert">{erro}</p>}
      <div className="btn-row">
        <button className="btn btn--dark" disabled={salvando}>
          {salvando ? 'Salvando…' : 'Salvar'}
        </button>
      </div>
    </form>
  );
}

function Lista({ cfg, onMudou }) {
  const [linhas, setLinhas] = useState(null);
  const [erro, setErro] = useState('');
  const [editando, setEditando] = useState(null);
  const [filtro, setFiltro] = useState('');

  const carregar = useCallback(async () => {
    let q = supabase.from(cfg.table).select('*');
    for (const [col, asc] of cfg.order) q = q.order(col, { ascending: asc });
    const { data, error } = await q;
    if (error) setErro(error.message);
    else setLinhas(data);
  }, [cfg]);
  useEffect(() => {
    setLinhas(null);
    setEditando(null);
    setFiltro('');
    carregar();
  }, [carregar]);

  const apagar = async (r) => {
    if (!window.confirm(`Apagar "${cfg.titulo(r)}"? Isso não pode ser desfeito.`)) return;
    const { error } = await supabase.from(cfg.table).delete().eq('id', r.id);
    if (error) return window.alert(error.message);
    carregar();
    onMudou();
  };

  if (editando)
    return (
      <Editor
        cfg={cfg}
        inicial={editando}
        onFechar={() => setEditando(null)}
        onSalvo={() => {
          setEditando(null);
          carregar();
          onMudou();
        }}
      />
    );

  const visiveis = (linhas || []).filter((r) => !filtro || r[cfg.filtro.campo] === filtro);
  return (
    <div className="admin__list">
      <div className="admin__bar">
        {cfg.filtro ? (
          <select className="admin__filter" value={filtro} onChange={(e) => setFiltro(e.target.value)} aria-label="Filtrar por seção">
            <option value="">Todas as seções</option>
            {cfg.filtro.opcoes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="btn btn--dark"
          onClick={() => setEditando({ ...cfg.novo(), ...(filtro && cfg.filtro ? { [cfg.filtro.campo]: filtro } : {}) })}
        >
          + Adicionar
        </button>
      </div>
      {erro && <p className="form__error">{erro}</p>}
      {!linhas && !erro && <p>Carregando…</p>}
      {linhas && !visiveis.length && <p className="empty">Nada por aqui ainda.</p>}
      <ul className="admin__rows">
        {visiveis.map((r) => (
          <li key={r.id} className="admin__row">
            <div>
              <b>{cfg.titulo(r)}</b>
              <small>{cfg.detalhe(r)}</small>
            </div>
            <div className="admin__actions">
              {cfg.link && r.publicado && (
                <a href={cfg.link(r)} target="_blank" rel="noopener">
                  Ver
                </a>
              )}
              <button type="button" onClick={() => setEditando(r)}>
                Editar
              </button>
              <button type="button" className="danger" onClick={() => apagar(r)}>
                Apagar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AdminPage() {
  const { reload } = useContent();
  const [sessao, setSessao] = useState(undefined);
  const [admin, setAdmin] = useState(null);
  const [aba, setAba] = useState('posts');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setAdmin(null);
    if (!sessao) return;
    supabase
      .from('fec_admins')
      .select('user_id')
      .eq('user_id', sessao.user.id)
      .maybeSingle()
      .then(({ data, error }) => setAdmin(!error && !!data));
  }, [sessao]);

  let corpo;
  if (sessao === undefined || (sessao && admin === null)) corpo = <p>Carregando…</p>;
  else if (!sessao) corpo = <Login />;
  else if (!admin)
    corpo = (
      <div className="form-card">
        <p>
          O usuário <b>{sessao.user.email}</b> não tem permissão de admin. Peça para quem cuida do Supabase rodar o comando de liberação para esse e-mail.
        </p>
        <button className="btn btn--outline" onClick={() => supabase.auth.signOut()}>
          Sair
        </button>
      </div>
    );
  else
    corpo = (
      <>
        <div className="admin__bar">
          <div className="admin__tabs" role="tablist">
            {Object.entries(TABELAS).map(([k, t]) => (
              <button key={k} type="button" role="tab" aria-selected={aba === k} onClick={() => setAba(k)}>
                {t.label}
              </button>
            ))}
          </div>
          <span className="admin__who">
            {sessao.user.email} ·{' '}
            <button type="button" onClick={() => supabase.auth.signOut()}>
              Sair
            </button>
          </span>
        </div>
        <Lista cfg={TABELAS[aba]} onMudou={reload} />
      </>
    );

  return (
    <section className="wrap page admin">
      {admin && <h1 className="shead__title admin__title">Painel do admin</h1>}
      {corpo}
    </section>
  );
}
