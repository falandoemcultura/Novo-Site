-- Falando em Cultura: estrutura do banco para o painel de admin.
-- Cole tudo isto no SQL Editor do Supabase e clique em "Run".

-- Quem pode postar (só os e-mails cadastrados aqui)
create table public.fec_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.fec_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.fec_admins where user_id = auth.uid());
$$;

-- Textos: Notícias, Coberturas e Pra Ler Com Calma
create table public.fec_posts (
  id uuid primary key default gen_random_uuid(),
  secao text not null check (secao in ('noticias', 'coberturas', 'pra-ler-com-calma')),
  slug text not null,
  titulo text not null,
  resumo text,
  corpo text not null,
  imagem_url text,
  categoria text,
  local text,
  nota numeric(2,1) check (nota between 0 and 5),
  autor text not null default 'Redação Falando em Cultura',
  data date not null default current_date,
  publicado boolean not null default true,
  created_at timestamptz not null default now(),
  unique (secao, slug)
);

-- Agenda ("Onde estaremos?")
create table public.fec_eventos (
  id uuid primary key default gen_random_uuid(),
  data date not null,
  titulo text not null,
  cidade text not null,
  acao text
);

-- Parceiros
create table public.fec_parceiros (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  logo_url text,
  link text,
  texto text,
  ordem int not null default 0
);

-- Segurança: todo mundo lê, só admin escreve
alter table public.fec_admins enable row level security;
alter table public.fec_posts enable row level security;
alter table public.fec_eventos enable row level security;
alter table public.fec_parceiros enable row level security;

create policy "admin se ve" on public.fec_admins for select using (user_id = auth.uid());

create policy "ler publicados" on public.fec_posts for select using (publicado or public.fec_is_admin());
create policy "admin escreve" on public.fec_posts for all using (public.fec_is_admin()) with check (public.fec_is_admin());

create policy "ler" on public.fec_eventos for select using (true);
create policy "admin escreve" on public.fec_eventos for all using (public.fec_is_admin()) with check (public.fec_is_admin());

create policy "ler" on public.fec_parceiros for select using (true);
create policy "admin escreve" on public.fec_parceiros for all using (public.fec_is_admin()) with check (public.fec_is_admin());

-- Imagens enviadas pelo admin
insert into storage.buckets (id, name, public) values ('imagens', 'imagens', true);
create policy "admin envia imagens" on storage.objects for insert with check (bucket_id = 'imagens' and public.fec_is_admin());
create policy "admin altera imagens" on storage.objects for update using (bucket_id = 'imagens' and public.fec_is_admin());
create policy "admin apaga imagens" on storage.objects for delete using (bucket_id = 'imagens' and public.fec_is_admin());

-- Conteúdo inicial (o que está hoje no site)
insert into public.fec_posts (secao, slug, titulo, resumo, corpo, imagem_url, categoria, local, nota, data) values
('noticias', 'show-inesquecivel-porto-alegre', 'Show inesquecível marca o fim de semana em Porto Alegre', null, 'Casa cheia, coro afinado e um bis que ninguém esperava. O fim de semana teve um daqueles shows que a cidade vai lembrar por muito tempo.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Ainecur_by_LaFamilia_at_Escenarios_del_Mundo_(19th_Ed)_-_Purple_stage.jpg?width=1200', null, null, null, '2026-11-08'),
('noticias', 'cinema-gaucho-premiacao', 'Cinema gaúcho brilha em nova premiação', null, 'Produções do Rio Grande do Sul levaram prêmios de direção, roteiro e fotografia. A gente separou o que vale ver assim que estrear.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Palco_Teatro_Regio_Parma.jpg?width=1200', null, null, null, '2026-11-06'),
('noticias', 'teatro-conecta-geracoes', 'Teatro emociona e conecta gerações', null, 'Avós, pais e netos na mesma plateia: a temporada mostrou que teatro bom não tem idade.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_do_palco_para_o_interior_do_Teatro_Santa_Isabel_na_pra%C3%A7a_da_Republica_no_Recife.jpg?width=1200', null, null, null, '2026-11-04'),
('noticias', 'edital-fomento-teatro', 'Edital municipal de fomento abre inscrições para grupos de teatro', null, 'As inscrições vão até o fim do mês e incluem montagens de rua, circulação e formação.', 'https://commons.wikimedia.org/wiki/Special:FilePath/A_puerta_cerrada_de_Jean-Paul_Sartre_Triki%C3%B1uela_Teatro_Universidad_de_Deusto.jpg?width=1200', null, null, null, '2026-10-30'),
('noticias', 'casa-de-espetaculos-reabre', 'Casa de espetáculos do Centro Histórico reabre após reforma', null, 'Com palco novo e acessibilidade ampliada, o espaço volta com programação gratuita no primeiro mês.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Kadr_ze_spektaklu_%E2%80%9ECz%C5%82owiek_wsp%C3%B3%C5%82czesny%2C_czyli_Ja%E2%80%9D.JPG?width=1200', null, null, null, '2026-10-27'),
('noticias', 'coletivo-drag-festas', 'Coletivo drag lança ciclo de festas com renda revertida', null, 'Cada edição apoia um projeto social diferente da cidade.', 'https://commons.wikimedia.org/wiki/Special:FilePath/View_of_a_performance_on_stage_from_the_wings.jpg?width=1200', null, null, null, '2026-10-24'),
('coberturas', 'celebracao-da-arte', 'Uma celebração da arte em cada detalhe', 'Espetáculo encanta o público com energia e emoção.', 'Do primeiro acorde ao último aplauso, a noite foi pensada nos detalhes: luz, figurino e um repertório que soube a hora de acelerar e a hora de respirar. Saímos com vontade de voltar.', 'https://commons.wikimedia.org/wiki/Special:FilePath/View_of_a_performance_on_stage_from_the_wings.jpg?width=1200', 'Música & Shows', 'Auditório Araújo Vianna', 4.5, '2026-11-07'),
('coberturas', 'auto-da-compadecida', 'Auto da Compadecida', 'João Grilo e Chicó voltam ao palco com um elenco que entende o tempo da piada e o do silêncio.', 'Tem montagem que a gente assiste e tem montagem que a gente vive. Esta é das segundas. O cenário é simples e é justamente por isso que a luz brilha.', 'https://commons.wikimedia.org/wiki/Special:FilePath/1_Tartuffe.jpg?width=1200', 'Teatro & Dança', 'Teatro Municipal', 5, '2026-10-12'),
('coberturas', 'cor-e-concreto', 'Cor & Concreto', 'Pop art brasileira dos anos 60 numa sala só.', 'Curadoria afiada, textos curtos e obras que conversam entre si. A sala final vale a visita sozinha.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Kadr_ze_spektaklu_%E2%80%9ECz%C5%82owiek_wsp%C3%B3%C5%82czesny%2C_czyli_Ja%E2%80%9D.JPG?width=1200', 'Artes Visuais', 'Museu de Arte da Cidade', 4, '2026-09-28'),
('coberturas', 'feira-do-livro-2026', 'Feira do Livro 2026', 'Ótimos autores convidados, mas a programação podia ter menos fila e mais conversa.', 'As mesas com autores locais foram o ponto alto. Já a área de vendas ficou apertada e os preços, salgados.', 'https://commons.wikimedia.org/wiki/Special:FilePath/A_puerta_cerrada_de_Jean-Paul_Sartre_Triki%C3%B1uela_Teatro_Universidad_de_Deusto.jpg?width=1200', 'Festivais', 'Centro de Convenções', 3.5, '2026-09-14'),
('pra-ler-com-calma', 'o-poder-da-cultura', 'O poder da cultura no nosso dia a dia', 'Uma reflexão sobre o que nos move através da arte.', 'A cultura não mora só no palco ou na parede do museu. Ela está na música do ônibus, na conversa depois do filme, no jeito como a cidade se encontra. Este texto é sobre isso: o que a arte faz com a gente quando a gente nem percebe.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_do_palco_para_o_interior_do_Teatro_Santa_Isabel_na_pra%C3%A7a_da_Republica_no_Recife.jpg?width=1200', 'Ensaio · 6 min', null, null, '2026-11-05'),
('pra-ler-com-calma', 'cena-drag-ocupar-a-cidade', 'O que a cena drag ensina sobre ocupar a cidade', 'Festa, política e afeto na mesma pista.', 'Quando a cena drag ocupa um espaço, ela muda quem se sente bem-vindo ali. Conversamos com artistas e público sobre o que fica depois que a música para.', 'https://commons.wikimedia.org/wiki/Special:FilePath/View_of_a_performance_on_stage_from_the_wings.jpg?width=1200', 'Ensaio · 8 min', null, null, '2026-10-22'),
('pra-ler-com-calma', 'por-que-damos-estrelas', 'Por que a gente dá estrelas (e quando não dá)', 'Como nascem as notas das nossas coberturas.', 'A nota resume a experiência, mas não substitui o texto. Explicamos como avaliamos e por que os textos daqui do Pra Ler Com Calma não levam estrela.', 'https://commons.wikimedia.org/wiki/Special:FilePath/A_puerta_cerrada_de_Jean-Paul_Sartre_Triki%C3%B1uela_Teatro_Universidad_de_Deusto.jpg?width=1200', 'Análise · 5 min', null, null, '2026-10-10');

insert into public.fec_eventos (data, titulo, cidade, acao) values
('2026-11-08', 'Sarau Cultural', 'Porto Alegre/RS', 'Cobertura ao vivo nos stories'),
('2026-11-15', 'Feira do Livro', 'Porto Alegre/RS', 'Bate-papo com autores e review no site'),
('2026-11-22', 'Festival Arte em Cena', 'Canoas/RS', 'Cobertura diária do festival'),
('2026-11-29', 'Baile das Divas', 'Porto Alegre/RS', 'Cobertura ao vivo nos stories'),
('2026-12-06', 'Cinema na Praça', 'São Leopoldo/RS', 'Review no site');

insert into public.fec_parceiros (nome, logo_url, link, texto, ordem) values
('LabEx', 'https://falando-em-cultura.vercel.app/assets/parceiros/labex.png', 'https://www.instagram.com/labex.ulbra/', 'Laboratório Experimental da Ulbra Canoas, que leva alunos de Jornalismo, Design e Marketing para coberturas e projetos reais.', 1),
('FIEGRS', null, null, null, 2),
('Rolezinho', null, null, null, 3);

