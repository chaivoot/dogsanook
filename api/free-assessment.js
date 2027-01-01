// Vercel Function: POST /api/free-assessment
// ------------------------------------------------------------------
// When someone submits the free-assessment form (src/pages/free-assessment.astro),
// the page opens the LINE OA chat with the summary prefilled AND calls this
// endpoint, which pushes the same summary from the หมาสนุก OA to the owner's
// own LINE. So the owner still gets the name + phone even if the customer
// never taps send in the chat.
//
// Env (Vercel > Settings > Environment Variables, never in the repo or chat):
//   LINE_CHANNEL_ACCESS_TOKEN  long-lived Messaging API token
//   LINE_NOTIFY_TO             owner's LINE user ID ("Your user ID" in LINE Developers)
// Missing env -> 503 and the page carries on (chat prefill still works).
// Each push uses 1 message from the OA's monthly quota.
// Nothing is stored and the payload is never logged.

const ZONES = ['กรุงเทพกรีฑา', 'รามคำแหง', 'พระราม 9', 'ลาดกระบัง', 'บางพลี', 'สุวรรณภูมิ']; // keep in sync with src/config/site.ts
const HOSTS = ['dogsanook.com', 'www.dogsanook.com'];
const MAX = 400;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const clean = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, MAX) : '');

export async function POST(request) {
  const origin = request.headers.get('origin') || '';
  let host = '';
  try { host = new URL(origin).hostname; } catch {}
  if (!HOSTS.includes(host)) return json(403, { ok: false });

  let d;
  try { d = await request.json(); } catch { return json(400, { ok: false }); }
  if (!d || typeof d !== 'object') return json(400, { ok: false });
  if (clean(d.website)) return json(200, { ok: true }); // honeypot: bots fill it, people never see it

  const f = {
    owner: clean(d.owner), phone: clean(d.phone), dog: clean(d.dog), breed: clean(d.breed), age: clean(d.age),
    zone: clean(d.zone), detail: clean(d.detail), place: clean(d.place), time: clean(d.time),
  };
  const problems = Array.isArray(d.problems) ? d.problems.slice(0, 12).map(clean).filter(Boolean) : [];
  if (!f.owner || !f.phone || !f.dog || !f.breed || !ZONES.includes(f.zone)) return json(400, { ok: false });
  if (f.phone.replace(/\D/g, '').length < 9) return json(400, { ok: false });

  // Tolerate common paste mistakes: surrounding quotes/spaces or a leading "Bearer ".
  const token = (process.env.LINE_CHANNEL_ACCESS_TOKEN || '').trim().replace(/^["']|["']$/g, '').replace(/^Bearer\s+/i, '');
  const to = (process.env.LINE_NOTIFY_TO || '').trim();
  if (!token || !to) return json(503, { ok: false });

  const lines = [
    'มีคนจองประเมินฟรีจากเว็บ',
    '',
    'ชื่อเจ้าของ: ' + f.owner,
    'เบอร์โทร: ' + f.phone,
    'ชื่อน้อง: ' + f.dog,
    'พันธุ์: ' + f.breed,
    'อายุ: ' + (f.age || '-'),
    'เรื่องที่อยากให้ช่วย: ' + (problems.length ? problems.join(', ') : '-'),
  ];
  if (f.detail) lines.push('เล่าเพิ่มเติม: ' + f.detail);
  lines.push('โซน: ' + f.zone);
  if (f.place) lines.push('หมู่บ้าน/คอนโด: ' + f.place);
  if (f.time) lines.push('วันเวลาที่สะดวก: ' + f.time);
  lines.push('', 'ลูกค้าอาจยังไม่ได้กดส่งในแชต LINE ถ้าไม่เห็นในแชต โทรกลับตามเบอร์ได้');

  try {
    const r = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
      body: JSON.stringify({ to, messages: [{ type: 'text', text: lines.join('\n').slice(0, 4900) }] }),
    });
    if (!r.ok) {
      // Status + token length only (never the token or customer data). A 32-char
      // token on a 401 means the Channel secret was pasted instead of the token.
      console.error('LINE push failed', r.status, 'tokenLen', token.length, 'toOk', /^U[0-9a-f]{32}$/.test(to));
      return json(502, { ok: false });
    }
  } catch {
    console.error('LINE push error');
    return json(502, { ok: false });
  }
  return json(200, { ok: true });
}
