// Cloudflare Worker for "Bé nói tiếng Anh": free AI with Workers AI (no API key, no card).
// Setup: add a Workers AI binding named AI (Settings > Bindings > Add > Workers AI).
// Sync (optional): add a KV namespace binding named SYNC so all family devices share progress.
// The free plan gives 10,000 Neurons a day (about 500+ chat turns); past that, requests
// simply fail until 00:00 UTC (7:00 sáng giờ Việt Nam) and the app uses its built-in lessons.
const ORIGINS = ['https://thaohan2706-debug.github.io'];
const TEXT_MODELS = ['@cf/meta/llama-3.1-8b-instruct-fp8-fast', '@cf/meta/llama-3.2-3b-instruct'];
const VISION_MODEL = '@cf/meta/llama-3.2-11b-vision-instruct';

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = ORIGINS.includes(origin) || (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).includes(origin);
    const cors = { 'Access-Control-Allow-Origin': ok ? origin : 'null', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: cors });
    if (!ok) return new Response('Forbidden', { status: 403, headers: cors });
    const url = new URL(req.url);
    if (url.pathname === '/sync') return sync(req, env, url, cors);
    if (req.method !== 'POST') return new Response('Forbidden', { status: 403, headers: cors });
    if (!env.AI) return json({ error: 'no_ai_binding' }, 500, cors);

    let body;
    try { body = await req.json(); } catch { return json({ error: 'bad_json' }, 400, cors); }
    const text = String(body.text || '').slice(0, 12000);
    const img = Array.isArray(body.images) && typeof body.images[0] === 'string' && body.images[0].length < 1500000 ? body.images[0] : '';
    if (!text) return json({ error: 'no_text' }, 400, cors);
    const messages = [
      { role: 'system', content: 'You are a kind, funny English tutor for young children. Always answer with one JSON object only, no other text.' },
      { role: 'user', content: text }
    ];
    const pull = r => typeof r === 'string' ? r : (r && (r.response ?? r.result?.response ?? r.result)) || '';
    try {
      if (img) {
        const input = { messages, image: 'data:image/jpeg;base64,' + img, max_tokens: 400 };
        try { return json({ text: pull(await env.AI.run(VISION_MODEL, input)) }, 200, cors); }
        catch (e) {
          if (!/agree/i.test(String(e))) throw e;
          await env.AI.run(VISION_MODEL, { prompt: 'agree' });
          return json({ text: pull(await env.AI.run(VISION_MODEL, input)) }, 200, cors);
        }
      }
      let last;
      for (const m of TEXT_MODELS) {
        try { const out = pull(await env.AI.run(m, { messages, max_tokens: 260, temperature: 0.8 })); if (out) return json({ text: typeof out === 'string' ? out : JSON.stringify(out) }, 200, cors); }
        catch (e) { last = e; }
      }
      throw last || new Error('empty');
    } catch (e) {
      const limit = /limit|quota|neuron|4006|capacity/i.test(String(e));
      return json({ error: limit ? 'rate_limited' : 'ai_error' }, limit ? 429 : 502, cors);
    }
  }
};
// Family sync: one JSON record per family code, merged key by key (newest wins).
async function sync(req, env, url, cors) {
  if (!env.SYNC) return json({ error: 'no_sync_binding' }, 500, cors);
  const code = String(url.searchParams.get('c') || '');
  if (!/^[A-Z0-9-]{10,40}$/.test(code)) return json({ error: 'bad_code' }, 400, cors);
  const k = 'fam:' + code;
  const cur = (await env.SYNC.get(k, 'json')) || { data: {} };
  if (req.method === 'GET') return json(cur, 200, cors);
  if (req.method !== 'POST') return json({ error: 'method' }, 405, cors);
  let body; try { body = await req.json(); } catch { return json({ error: 'bad_json' }, 400, cors); }
  const inc = body && typeof body.data === 'object' ? body.data : {};
  let changed = false;
  for (const [key, val] of Object.entries(inc)) {
    if (!/^kidsEn[A-Za-z]{1,30}$/.test(key) || !Array.isArray(val) || val.length !== 2) continue;
    const [v, ts] = val; if (typeof ts !== 'number' || (v !== null && typeof v !== 'string') || (v && v.length > 200000)) continue;
    if (!cur.data[key] || cur.data[key][1] < ts) { cur.data[key] = [v, ts]; changed = true; }
  }
  if (changed) { cur.t = Date.now(); const s = JSON.stringify(cur); if (s.length > 1000000) return json({ error: 'too_big' }, 413, cors); await env.SYNC.put(k, s); }
  return json(cur, 200, cors);
}
const json = (o, s, h) => new Response(JSON.stringify(o), { status: s, headers: { ...h, 'content-type': 'application/json' } });
