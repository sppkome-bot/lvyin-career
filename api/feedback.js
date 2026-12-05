import { put } from '@vercel/blob';

const MAX_BODY = 16 * 1024;
const TYPES = new Set(['bug', 'suggestion', 'other']);
const hits = new Map();

function text(value, max = 2000) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, max);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method not allowed' });
  }

  let raw = req.body;
  try {
    if (typeof raw === 'string') raw = JSON.parse(raw);
  } catch {
    return res.status(400).json({ error: 'invalid json' });
  }
  if (!raw || typeof raw !== 'object') {
    return res.status(400).json({ error: 'invalid body' });
  }
  if (JSON.stringify(raw).length > MAX_BODY) {
    return res.status(413).json({ error: 'too large' });
  }

  // 简单蜜罐：正常用户不会填写隐藏字段
  if (raw.website) return res.status(200).json({ ok: true });

  const type = TYPES.has(String(raw.type)) ? String(raw.type) : 'other';
  const content = text(raw.text, 2000);
  if (content.length < 5) {
    return res.status(400).json({ error: '内容太短' });
  }
  const contact = text(raw.contact, 120);
  const build = text(raw.build, 40);
  const page = text(raw.page, 80);
  const anon = text(raw.anon, 40).toLowerCase();

  const ip = String(
    req.headers['x-forwarded-for'] ||
      req.headers['x-real-ip'] ||
      (req.socket && req.socket.remoteAddress) ||
      'unknown'
  ).split(',')[0].trim();

  const now = Date.now();
  const key = ip;
  const last = hits.get(key);
  if (last && now - last < 15000) {
    return res.status(202).json({ ok: true, skipped: true });
  }
  hits.set(key, now);
  if (hits.size > 3000) {
    for (const [k, t] of hits) {
      if (now - t > 10 * 60 * 1000) hits.delete(k);
    }
  }

  const date = new Date(now).toISOString().slice(0, 10);
  const pathname = `feedback/${date}/${now}-${Math.random().toString(36).slice(2, 8)}.json`;
  const payload = {
    v: 1,
    type,
    text: content,
    contact,
    build,
    page,
    anon: /^[a-f0-9]{16,40}$/.test(anon) ? anon : '',
    receivedAt: new Date(now).toISOString(),
    userAgent: text(req.headers['user-agent'], 240),
    referer: text(req.headers.referer, 240),
  };

  try {
    await put(pathname, JSON.stringify(payload), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      cacheControlMaxAge: 60,
    });
  } catch (error) {
    console.error('feedback put failed', error);
    return res.status(500).json({ error: 'store failed' });
  }

  return res.status(200).json({ ok: true });
}
