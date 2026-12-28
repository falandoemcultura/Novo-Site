// Placeholder content. News, reviews, essays and events are fictional examples;
// photos are free Wikimedia Commons images standing in for real ones.

export const commons = (file, width) =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(file.replace(/ /g, '_')) +
  '?width=' +
  width;

const IMG = {
  show: 'Ainecur by LaFamilia at Escenarios del Mundo (19th Ed) - Purple stage.jpg',
  palco: 'Palco Teatro Regio Parma.jpg',
  plateia: 'Vista do palco para o interior do Teatro Santa Isabel na praça da Republica no Recife.jpg',
  bastidor: 'View of a performance on stage from the wings.jpg',
  tartuffe: '1 Tartuffe.jpg',
  sartre: 'A puerta cerrada de Jean-Paul Sartre Trikiñuela Teatro Universidad de Deusto.jpg',
  kadr: 'Kadr ze spektaklu „Człowiek współczesny, czyli Ja”.JPG',
};

const REDACAO = 'Redação Falando em Cultura';

export const NEWS = [
  { id: 'show-inesquecivel-porto-alegre', d: '08 NOV', data: '8 de novembro de 2026', autor: REDACAO, img: IMG.show, t: 'Show inesquecível marca o fim de semana em Porto Alegre', body: 'Casa cheia, coro afinado e um bis que ninguém esperava. O fim de semana teve um daqueles shows que a cidade vai lembrar por muito tempo.' },
  { id: 'cinema-gaucho-premiacao', d: '06 NOV', data: '6 de novembro de 2026', autor: REDACAO, img: IMG.palco, t: 'Cinema gaúcho brilha em nova premiação', body: 'Produções do Rio Grande do Sul levaram prêmios de direção, roteiro e fotografia. A gente separou o que vale ver assim que estrear.' },
  { id: 'teatro-conecta-geracoes', d: '04 NOV', data: '4 de novembro de 2026', autor: REDACAO, img: IMG.plateia, t: 'Teatro emociona e conecta gerações', body: 'Avós, pais e netos na mesma plateia: a temporada mostrou que teatro bom não tem idade.' },
  { id: 'edital-fomento-teatro', d: '30 OUT', data: '30 de outubro de 2026', autor: REDACAO, img: IMG.sartre, t: 'Edital municipal de fomento abre inscrições para grupos de teatro', body: 'As inscrições vão até o fim do mês e incluem montagens de rua, circulação e formação.' },
  { id: 'casa-de-espetaculos-reabre', d: '27 OUT', data: '27 de outubro de 2026', autor: REDACAO, img: IMG.kadr, t: 'Casa de espetáculos do Centro Histórico reabre após reforma', body: 'Com palco novo e acessibilidade ampliada, o espaço volta com programação gratuita no primeiro mês.' },
  { id: 'coletivo-drag-festas', d: '24 OUT', data: '24 de outubro de 2026', autor: REDACAO, img: IMG.bastidor, t: 'Coletivo drag lança ciclo de festas com renda revertida', body: 'Cada edição apoia um projeto social diferente da cidade.' },
];

export const COBERTURAS = [
  { id: 'celebracao-da-arte', cat: 'Música & Shows', img: IMG.bastidor, t: 'Uma celebração da arte em cada detalhe', nota: 4.5, resumo: 'Espetáculo encanta o público com energia e emoção.', local: 'Auditório Araújo Vianna', data: '7 de novembro de 2026', autor: REDACAO, body: 'Do primeiro acorde ao último aplauso, a noite foi pensada nos detalhes: luz, figurino e um repertório que soube a hora de acelerar e a hora de respirar. Saímos com vontade de voltar.' },
  { id: 'auto-da-compadecida', cat: 'Teatro & Dança', img: IMG.tartuffe, t: 'Auto da Compadecida', nota: 5, resumo: 'João Grilo e Chicó voltam ao palco com um elenco que entende o tempo da piada e o do silêncio.', local: 'Teatro Municipal', data: '12 de outubro de 2026', autor: REDACAO, body: 'Tem montagem que a gente assiste e tem montagem que a gente vive. Esta é das segundas. O cenário é simples e é justamente por isso que a luz brilha.' },
  { id: 'cor-e-concreto', cat: 'Artes Visuais', img: IMG.kadr, t: 'Cor & Concreto', nota: 4, resumo: 'Pop art brasileira dos anos 60 numa sala só.', local: 'Museu de Arte da Cidade', data: '28 de setembro de 2026', autor: REDACAO, body: 'Curadoria afiada, textos curtos e obras que conversam entre si. A sala final vale a visita sozinha.' },
  { id: 'feira-do-livro-2026', cat: 'Festivais', img: IMG.sartre, t: 'Feira do Livro 2026', nota: 3.5, resumo: 'Ótimos autores convidados, mas a programação podia ter menos fila e mais conversa.', local: 'Centro de Convenções', data: '14 de setembro de 2026', autor: REDACAO, body: 'As mesas com autores locais foram o ponto alto. Já a área de vendas ficou apertada e os preços, salgados.' },
];

export const ENSAIOS = [
  { id: 'o-poder-da-cultura', img: IMG.plateia, t: 'O poder da cultura no nosso dia a dia', resumo: 'Uma reflexão sobre o que nos move através da arte.', meta: 'Ensaio · 6 min', data: '5 de novembro de 2026', autor: REDACAO, body: 'A cultura não mora só no palco ou na parede do museu. Ela está na música do ônibus, na conversa depois do filme, no jeito como a cidade se encontra. Este texto é sobre isso: o que a arte faz com a gente quando a gente nem percebe.' },
  { id: 'cena-drag-ocupar-a-cidade', img: IMG.bastidor, t: 'O que a cena drag ensina sobre ocupar a cidade', resumo: 'Festa, política e afeto na mesma pista.', meta: 'Ensaio · 8 min', data: '22 de outubro de 2026', autor: REDACAO, body: 'Quando a cena drag ocupa um espaço, ela muda quem se sente bem-vindo ali. Conversamos com artistas e público sobre o que fica depois que a música para.' },
  { id: 'por-que-damos-estrelas', img: IMG.sartre, t: 'Por que a gente dá estrelas (e quando não dá)', resumo: 'Como nascem as notas das nossas coberturas.', meta: 'Análise · 5 min', data: '10 de outubro de 2026', autor: REDACAO, body: 'A nota resume a experiência, mas não substitui o texto. Explicamos como avaliamos e por que os textos daqui do Fala aí Produção não levam estrela.' },
];

// Sections with a list page and one page per text (#/<section>/<id>).
export const SECTIONS = {
  noticias: { title: 'Notícias', items: NEWS },
  coberturas: { title: 'Coberturas', items: COBERTURAS },
  'pra-ler-com-calma': { title: 'Fala aí Produção', items: ENSAIOS },
};

// A section's key is what the database stores; its address can differ.
// Fala aí Produção keeps its old key "pra-ler-com-calma" so the texts already
// saved in the database stay where they are.
const SECTION_URL = { 'pra-ler-com-calma': 'fala-ai-producao' };
const URL_SECTION = Object.fromEntries(Object.entries(SECTION_URL).map(([k, v]) => [v, k]));
export const secaoUrl = (key) => SECTION_URL[key] || key;
export const secaoDaUrl = (seg) => URL_SECTION[seg] || seg;

export const EVENTOS = [
  { id: 'a1', d: '08', m: 'NOV', t: 'Sarau Cultural', cidade: 'Porto Alegre/RS', acao: 'Cobertura ao vivo nos stories' },
  { id: 'a2', d: '15', m: 'NOV', t: 'Feira do Livro', cidade: 'Porto Alegre/RS', acao: 'Bate-papo com autores e review no site' },
  { id: 'a3', d: '22', m: 'NOV', t: 'Festival Arte em Cena', cidade: 'Canoas/RS', acao: 'Cobertura diária do festival' },
  { id: 'a4', d: '29', m: 'NOV', t: 'Baile das Divas', cidade: 'Porto Alegre/RS', acao: 'Cobertura ao vivo nos stories' },
  { id: 'a5', d: '06', m: 'DEZ', t: 'Cinema na Praça', cidade: 'São Leopoldo/RS', acao: 'Review no site' },
];

// Fallback partners, used only if the database does not answer.
export const PARCEIROS = [
  {
    id: 'labex',
    nome: 'LabEx',
    logo: '/assets/parceiros/labex.png',
    url: 'https://www.instagram.com/labex.ulbra/',
    texto: 'Laboratório Experimental da Ulbra Canoas, que leva alunos de Jornalismo, Design e Marketing para coberturas e projetos reais.',
  },
  {
    id: 'teatro-fiergs',
    nome: 'Teatro FIERGS',
    logo: '/assets/parceiros/teatro-fiergs.png',
    url: 'https://cefiergs.com.br/',
    texto: 'Teatro do Centro de Eventos FIERGS, em Porto Alegre, palco de espetáculos que a gente acompanha de perto.',
  },
  {
    id: 'rolezinho',
    nome: 'Rolezinho RS',
    logo: '/assets/parceiros/rolezinho.png',
    url: 'https://www.instagram.com/rolezinho.rs/',
    texto: 'Dicas de rolês, eventos e programação cultural pelo Rio Grande do Sul.',
  },
];

export const PARCERIA_FORMATOS = [
  { t: 'Conteúdo patrocinado', d: 'Post ou série patrocinada, sempre sinalizada e sem mexer na nota.' },
  { t: 'Cobertura de evento', d: 'A gente vai ao seu evento, festival ou temporada e conta como foi.' },
  { t: 'Apoio institucional', d: 'Parcerias com espaços culturais, produtoras e projetos.' },
];

export const FAQS = [
  { q: 'Como divulgo meu evento na agenda?', a: 'Preenche o formulário “Divulgue seu evento” aqui em cima com data, local e linguagem. A gente responde em até 2 dias úteis.' },
  { q: 'Vocês cobram para fazer cobertura ou crítica?', a: 'Não. Crítica não se compra. Parcerias e anúncios existem, mas são sempre sinalizados e nunca interferem na nota.' },
  { q: 'Como funcionam as notas?', a: 'De 1 a 5 estrelas. A nota resume a experiência como um todo: elenco, direção, produção e o quanto a gente saiu tocado.' },
  { q: 'Posso usar os textos do site?', a: 'Pode citar com crédito e link pro Falando em Cultura. Para reproduzir o texto inteiro, fala com a gente antes.' },
  { q: 'Onde acompanho as coberturas ao vivo?', a: 'No Instagram @falandoemcultura. Nos dias de evento, a cobertura rola nos stories e a crítica completa chega aqui no site.' },
];

export const CONTACT_TABS = [
  { k: 'divulgue', t: 'Divulgue seu evento', d: 'Peça cobertura ou entre na agenda.', title: 'Conta do seu evento', ph: 'Sinopse, link de ingressos, contato da produção…' },
  { k: 'anuncie', t: 'Anuncie / parcerias', d: 'Mídia kit, patrocínio e apoio institucional.', title: 'Bora fazer junto', ph: 'Conta um pouco da sua marca e do que você imagina…' },
  { k: 'contato', t: 'Contato', d: 'Sugestões, correções, imprensa ou só um oi.', title: 'Manda sua mensagem', ph: 'Escreve aqui…' },
];

// Where the contact form messages are delivered.
export const CONTATO_EMAIL = 'falecomnataniel@gmail.com';

export const NAV = [
  { label: 'Notícias', href: '#/noticias' },
  { label: 'Coberturas', href: '#/coberturas' },
  { label: 'Fala aí Produção', href: '#/fala-ai-producao' },
  { label: 'Parceiros', href: '#/parceiros' },
  { label: 'Contato', href: '#/contato' },
];

export const SOCIAL = {
  instagram: 'https://www.instagram.com/falandoemcultura/',
  spotify: 'https://open.spotify.com/playlist/0yxAOsPADbESFqlxPn3sqQ',
};

export const EMAIL_RE = /^\S+@\S+\.\S+$/;
