// Cloudflare Worker: keeps the Anthropic API key secret for "Bé nói tiếng Anh".
// Settings (Cloudflare dashboard > Worker > Settings > Variables):
//   ANTHROPIC_API_KEY  (secret)  your key from console.anthropic.com
//   ALLOWED_ORIGIN     (text)    https://thaohan2706-debug.github.io
// Optional: bind a KV namespace as LIMITS to cap requests per day.
const MODEL = 'claude-opus-5-5';
const DAILY_LIMIT = 400;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: cors });
    if (!ok || req.method !== 'POST') return new Response('Forbidden', { status: 403, headers: cors });

    if (env.LIMITS) {
      const day = new Date().toISOString().slice(0, 10);
      const n = +(await env.LIMITS.get(day) || 0);
      if (n >= DAILY_LIMIT) return json({ error: 'daily_limit' }, 429, cors);
      await env.LIMITS.put(day, String(n + 1), { expirationTtl: 172800 });
    }

    let body;
    try { body = await req.json(); } catch { return json({ error: 'bad_json' }, 400, cors); }
    const text = String(body.text || '').slice(0, 12000);
    const images = Array.isArray(body.images) ? body.images.slice(0, 1) : [];
    if (!text) return json({ error: 'no_text' }, 400, cors);

    const content = images
      .filter(d => typeof d === 'string' && d.length < 1500000)
      .map(d => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } }));
    content.push({ type: 'text', text });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 2048, output_config: { effort: 'low' }, messages: [{ role: 'user', content }] })
    });
    if (!r.ok) return json({ error: 'upstream', status: r.status }, r.status === 429 ? 429 : 502, cors);
    const j = await r.json();
    if (j.stop_reason === 'refusal') return json({ error: 'refusal' }, 200, cors);
    const out = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    return json({ text: out }, 200, cors);
  }
};
const json = (o, s, h) => new Response(JSON.stringify(o), { status: s, headers: { ...h, 'content-type': 'application/json' } });
