// Cloudflare Worker: memberi kredensial TURN sementara untuk andu OS Telepon.
// Secrets yang wajib diisi: TURN_KEY_ID dan TURN_KEY_API_TOKEN
const ALLOWED = ['https://os.andu.my.id'];

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (!ALLOWED.includes(origin)) return new Response('Forbidden', { status: 403 });
    const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store', 'Vary': 'Origin' };
    if (request.method !== 'GET') return new Response(null, { status: 204, headers });

    const res = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: 14400 }) // 4 jam
    });
    if (!res.ok) return new Response('TURN error', { status: 502, headers });
    return new Response(await res.text(), { headers: { ...headers, 'Content-Type': 'application/json' } });
  }
};
