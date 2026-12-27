import { createContext, useContext } from 'react';
import { COBERTURAS, ENSAIOS, EVENTOS, NEWS, PARCEIROS, commons } from './data.js';
import { supabase } from './lib/supabase.js';

const MES_CURTO = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const MES_LONGO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

function partes(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d };
}

export function fromPost(r) {
  const { y, m, d } = partes(r.data);
  return {
    id: r.slug,
    iso: r.data,
    t: r.titulo,
    resumo: r.resumo,
    body: r.corpo,
    img: r.imagem_url,
    cat: r.categoria,
    local: r.local,
    nota: r.nota == null ? null : Number(r.nota),
    autor: r.autor,
    data: `${d} de ${MES_LONGO[m - 1]} de ${y}`,
    d: `${String(d).padStart(2, '0')} ${MES_CURTO[m - 1]}`,
  };
}

export function fromEvento(r) {
  const { m, d } = partes(r.data);
  return { id: r.id, iso: r.data, d: String(d).padStart(2, '0'), m: MES_CURTO[m - 1], t: r.titulo, cidade: r.cidade, acao: r.acao };
}

export function fromParceiro(r) {
  return { id: r.id, nome: r.nome, logo: r.logo_url, url: r.link, texto: r.texto };
}

const hoje = () => new Date().toISOString().slice(0, 10);

// Conteúdo de reserva, caso o banco não responda.
const fixo = (items) => items.map((i) => ({ ...i, img: commons(i.img, 1200), cat: i.cat || i.meta }));
export const FALLBACK = {
  posts: { noticias: fixo(NEWS), coberturas: fixo(COBERTURAS), 'pra-ler-com-calma': fixo(ENSAIOS) },
  eventos: EVENTOS,
  parceiros: PARCEIROS,
};

export async function loadContent() {
  const [posts, eventos, parceiros] = await Promise.all([
    supabase.from('fec_posts').select('*').eq('publicado', true).order('data', { ascending: false }).order('created_at', { ascending: false }),
    supabase.from('fec_eventos').select('*').gte('data', hoje()).order('data'),
    supabase.from('fec_parceiros').select('*').order('ordem').order('nome'),
  ]);
  const erro = posts.error || eventos.error || parceiros.error;
  if (erro) throw erro;
  const porSecao = { noticias: [], coberturas: [], 'pra-ler-com-calma': [] };
  for (const r of posts.data) porSecao[r.secao]?.push(fromPost(r));
  return { posts: porSecao, eventos: eventos.data.map(fromEvento), parceiros: parceiros.data.map(fromParceiro) };
}

export const ContentContext = createContext({ ...FALLBACK, reload: () => {} });
export const useContent = () => useContext(ContentContext);
