// Vercel serverless function behind the contact form (POST /api/contato).
// It forwards the message to FormSubmit, so the destination e-mail stays on
// the server and never appears in the site's public code. The address can be
// changed in Vercel with the CONTATO_EMAIL environment variable.
const DESTINO = process.env.CONTATO_EMAIL || 'falecomnataniel@gmail.com';
const SITE = 'https://falandoemcultura.com.br/';
const MAX_CAMPO = 5000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: 'false', message: 'Use POST' });
  }

  const entrada = req.body && typeof req.body === 'object' ? req.body : {};
  if (entrada._honey) return res.status(200).json({ success: 'true' }); // spam bot

  const dados = {};
  for (const [k, v] of Object.entries(entrada)) {
    if (k.startsWith('_') || typeof v !== 'string') continue;
    dados[k.slice(0, 60)] = v.slice(0, MAX_CAMPO);
  }
  if (!dados.Nome?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email || '')) {
    return res.status(400).json({ success: 'false', message: 'Nome ou e-mail inválido' });
  }

  try {
    const resp = await fetch(`https://formsubmit.co/ajax/${DESTINO}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        // FormSubmit ties the form's activation to the site it is sent from.
        Origin: SITE.replace(/\/$/, ''),
        Referer: SITE,
      },
      body: JSON.stringify({
        ...dados,
        _subject: `Site Falando em Cultura: ${dados['Assunto do formulário'] || 'Contato'} (${dados.Nome})`,
        _replyto: dados.email,
        _template: 'table',
        _captcha: 'false',
      }),
    });
    const json = await resp.json().catch(() => ({}));
    const ok = resp.ok && String(json.success) === 'true';
    return res.status(ok ? 200 : 502).json({ success: String(ok), message: json.message || `HTTP ${resp.status}` });
  } catch (err) {
    return res.status(502).json({ success: 'false', message: String(err?.message || err) });
  }
}
