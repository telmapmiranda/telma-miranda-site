const labels = {
  visit: 'Visitas ao site',
  email: 'Pedir consulta por email',
  whatsapp: 'Falar por WhatsApp',
  advent: 'Aceder ao Advento',
  board: 'Pedir quadro de orientação',
  book: 'Pedir caderno de exercícios',
  screening: 'Ver detalhes do rastreio cognitivo',
  assessment: 'Ver detalhes da avaliação neuropsicológica'
};
const origins = ['Google', 'Instagram', 'Facebook', 'Acesso direto', 'Outros'];
const protectedHeaders = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'same-origin' };

function page(body, status = 200) {
  return new Response(`<!doctype html><html lang="pt-PT"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Indicadores do meu site</title><style>body{margin:2rem auto;padding:0 1rem;max-width:42rem;background:#f7f5f0;color:#173c31;font:1rem/1.5 system-ui,sans-serif}h1{line-height:1.15}form{display:flex;align-items:end;gap:.7rem;flex-wrap:wrap}label{display:grid;gap:.3rem}input,select,button{font:inherit;padding:.6rem;border:1px solid #bec9c3;border-radius:.35rem}button{background:#173c31;color:white;cursor:pointer}table{width:100%;border-collapse:collapse;background:white}td,th{padding:.55rem;border-bottom:1px solid #d5dcd7;text-align:left}td:last-child,th:last-child{text-align:right}</style><main><h1>Indicadores do meu site</h1>${body}</main></html>`, {status, headers: {...protectedHeaders, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"}});
}
const form = `<form method="post"><label>Código de acesso<input name="code" type="password" required maxlength="128" autocomplete="current-password"></label><label>Período<select name="days"><option value="7">Últimos 7 dias</option><option value="28" selected>Últimos 28 dias</option><option value="90">Últimos 90 dias</option></select></label><button>Ver indicadores</button></form>`;

export class SiteCounters {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS totals (day TEXT, kind TEXT, count INTEGER NOT NULL, PRIMARY KEY(day,kind))');
  }
  async fetch(request) {
    if (request.method === 'POST') {
      const {kind, origin} = await request.json();
      const day = new Date().toISOString().slice(0, 10);
      const add = key => this.sql.exec('INSERT INTO totals VALUES (?, ?, 1) ON CONFLICT(day,kind) DO UPDATE SET count = count + 1', day, key);
      add(kind);
      if (kind === 'visit') add('origin:' + origin);
      return new Response(null, {status: 204});
    }
    const days = Number(new URL(request.url).searchParams.get('days'));
    const today = new Date().setUTCHours(0, 0, 0, 0);
    const date = offset => new Date(today + offset * 86400000).toISOString().slice(0, 10);
    const since = date(1 - days);
    const earlier = date(1 - days * 2);
    const sums = (from, until) => Object.fromEntries([...this.sql.exec('SELECT kind, SUM(count) AS count FROM totals WHERE day >= ? AND day < ? GROUP BY kind', from, until)].map(row => [row.kind, row.count]));
    return Response.json({current: sums(since, date(1)), previous: sums(earlier, since)});
  }
}

async function authorized(code, env) {
  if (typeof code !== 'string' || code.length > 128) return false;
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code.trim())));
  const expected = env.INDICADORES_HASH;
  if (!/^[0-9a-f]{64}$/.test(expected ?? '')) return false;
  let difference = 0;
  for (let i = 0; i < digest.length; i++) difference |= digest[i] ^ parseInt(expected.slice(i * 2, i * 2 + 2), 16);
  return difference === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isPanel = url.pathname === '/indicadores' || url.pathname === '/indicadores/';
    const isEvent = url.pathname === '/api/indicadores/evento';
    if (!isPanel && !isEvent) return env.ASSETS.fetch(request);
    if (isPanel && request.method === 'GET') return page(form);
    const originHeader = request.headers.get('Origin');
    const sameOrigin = originHeader === url.origin;
    const privateBrowser = isPanel && (originHeader === null || originHeader === 'null') &&
      request.headers.get('Sec-Fetch-Site') !== 'cross-site';
    if (request.method !== 'POST' || (!sameOrigin && !privateBrowser)) {
      return isPanel
        ? page('<p role="alert">Abra novamente o painel para enviar o código.</p>' + form, 403)
        : new Response(null, {status: 405, headers: protectedHeaders});
    }
    if (Number(request.headers.get('Content-Length')) > 2048) return new Response(null, {status: 413, headers: protectedHeaders});
    const counters = env.SITE_COUNTERS.getByName('site');
    if (isEvent) {
      let event;
      try { event = await request.json(); } catch { return new Response(null, {status: 400}); }
      if (!event || !Object.hasOwn(labels, event.kind)) return new Response(null, {status: 400});
      const origin = origins.includes(event.origin) ? event.origin : 'Outros';
      return counters.fetch('https://counters.invalid/', {method: 'POST', body: JSON.stringify({kind: event.kind, origin})});
    }
    let input;
    try { input = await request.formData(); } catch { return page(form, 400); }
    if (!await authorized(input.get('code'), env)) return page('<p role="alert">Código incorreto.</p>' + form, 401);
    const requested = Number(input.get('days'));
    const days = [7, 28, 90].includes(requested) ? requested : 28;
    let current, previous;
    try {
      const result = await counters.fetch('https://counters.invalid/?days=' + days);
      if (!result.ok) throw new Error('Counters unavailable');
      ({current, previous} = await result.json());
    } catch {
      return page('<p role="alert">Não foi possível carregar os indicadores. Tente novamente.</p>' + form, 503);
    }
    const rows = Object.entries(labels).map(([key, title]) => `<tr><th scope="row">${title}</th><td>${current[key] ?? 0}</td><td>${previous[key] ?? 0}</td></tr>`).join('');
    const originRows = origins.map(name => `<tr><th scope="row">${name}</th><td>${current['origin:' + name] ?? 0}</td></tr>`).join('');
    return page(form + `<p><strong>Últimos ${days} dias · ${current.visit ?? 0} visitas</strong></p><p>Os números contam visitas e cliques desde a ativação, mediante aceitação dos cookies de análise.</p><table><thead><tr><th>Ação</th><th>Período</th><th>Anterior</th></tr></thead><tbody>${rows}</tbody></table><h2>De onde vieram</h2><table><thead><tr><th>Origem</th><th>Visitas</th></tr></thead><tbody>${originRows}</tbody></table><h2>Pesquisas no Google</h2><p><a href="https://search.google.com/search-console">Ver consultas na Search Console</a></p>`);
  }
};
