-- Troca o FIERGS pelo Teatro FIERGS e completa o Rolezinho
update public.fec_parceiros set
  nome = 'Teatro FIERGS',
  logo_url = 'https://falando-em-cultura.vercel.app/assets/parceiros/teatro-fiergs.png',
  link = 'https://cefiergs.com.br/',
  texto = 'Teatro do Centro de Eventos FIERGS, em Porto Alegre, palco de espetáculos que a gente acompanha de perto.'
where nome in ('FIEGRS', 'FIERGS', 'Sistema FIERGS', 'Teatro FIERGS');

update public.fec_parceiros set
  nome = 'Rolezinho RS',
  logo_url = 'https://falando-em-cultura.vercel.app/assets/parceiros/rolezinho.png',
  link = 'https://www.instagram.com/rolezinho.rs/',
  texto = 'Dicas de rolês, eventos e programação cultural pelo Rio Grande do Sul.'
where nome in ('Rolezinho', 'Rolezinho RS');
