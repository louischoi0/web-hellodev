// Serves the built site (dist/) and stores contact-form submissions.
// No dependencies. Usage: node server.mjs   (PORT defaults to 9204)
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { appendFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

// Minimal .env loader (Node 18 has no --env-file). Real environment variables win.
try {
  const envPath = fileURLToPath(new URL('./.env', import.meta.url));
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch {}

const root = resolve(fileURLToPath(new URL('./dist', import.meta.url)));
const dataFile = resolve(fileURLToPath(new URL('./data/inquiries.jsonl', import.meta.url)));
const port = Number(process.env.PORT ?? 9204);
const host = process.env.HOST ?? '0.0.0.0';
// Behind the Cloudflare tunnel every request arrives from 127.0.0.1, so the visitor's
// address comes from CF-Connecting-IP. Set TRUST_PROXY=1 only together with a loopback
// HOST, otherwise anyone reaching the port directly could spoof it to dodge the rate limit.
const trustProxy = process.env.TRUST_PROXY === '1';

// Notification mail. Enabled only when SMTP_HOST, SMTP_USER, SMTP_PASS and NOTIFY_TO are set.
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_TO, MAIL_FROM } = process.env;
const mailer = SMTP_HOST && SMTP_USER && SMTP_PASS && NOTIFY_TO
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 465),
      secure: Number(SMTP_PORT ?? 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

async function notify(entry) {
  if (!mailer) return;
  await mailer.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: NOTIFY_TO,
    replyTo: entry.email,
    subject: `[헬로월드] 새 문의: ${entry.role} (${entry.size})`,
    text: [
      '새 문의가 접수되었습니다. 이 메일에 답장하면 문의자에게 전달됩니다.',
      '',
      `회사 규모: ${entry.size}`,
      `직무: ${entry.role}`,
      `이메일: ${entry.email}`,
      `문의한 페이지 언어: ${entry.lang}`,
      '',
      '문의 내용:',
      entry.message,
    ].join('\n'),
  });
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

// The form sends a size code; inquiries are stored and mailed with the Korean label.
const SIZES = { '1-10': '1~10명', '11-50': '11~50명', '51-200': '51~200명', '201-1000': '201~1000명', '1000+': '1000명 이상' };
// Pages cached from before the codes still send the label itself.
const SIZE_LABELS = Object.values(SIZES);
// Every page language that has a form (src/i18n). Anything else is recorded as the default.
const LANGS = ['ko', 'en'];
// Each error carries a code, which the page turns into text in its own language (form.errors in
// src/i18n). The Korean text is the fallback for pages cached from before the codes.
const ERRORS = {
  too_long: [413, '내용이 너무 깁니다.'],
  bad_request: [400, '잘못된 요청입니다.'],
  rate_limited: [429, '잠시 후 다시 시도해 주세요.'],
  size: [400, '회사 규모를 선택해 주세요.'],
  role: [400, '직무를 입력해 주세요.'],
  message: [400, '문의 내용을 입력해 주세요.'],
  email: [400, '이메일 주소를 확인해 주세요.'],
  server: [500, '서버 오류입니다.'],
};
const hits = new Map(); // ip -> timestamps, simple rate limit: 5 per hour

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

function fail(res, code) {
  const [status, error] = ERRORS[code];
  send(res, status, { code, error });
}

async function handleInquiry(req, res) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return fail(res, 'too_long');
  }
  let data;
  try { data = JSON.parse(raw); } catch { return fail(res, 'bad_request'); }
  if (data === null || typeof data !== 'object') return fail(res, 'bad_request');

  if (data.website) return send(res, 200, { ok: true }); // honeypot: pretend success
  const ip = (trustProxy && req.headers['cf-connecting-ip']) || req.socket.remoteAddress || 'unknown';
  if (limited(ip)) return fail(res, 'rate_limited');

  const size = String(data.size ?? '').trim();
  const entry = {
    size: Object.hasOwn(SIZES, size) ? SIZES[size] : SIZE_LABELS.includes(size) ? size : '',
    role: String(data.role ?? '').trim().slice(0, 100),
    message: String(data.message ?? '').trim().slice(0, 4000),
    email: String(data.email ?? '').trim().slice(0, 200),
    lang: LANGS.includes(data.lang) ? data.lang : LANGS[0],
  };
  if (!entry.size) return fail(res, 'size');
  if (!entry.role) return fail(res, 'role');
  if (!entry.message) return fail(res, 'message');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) return fail(res, 'email');

  await mkdir(resolve(dataFile, '..'), { recursive: true });
  await appendFile(dataFile, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');
  // The inquiry is already saved; a mail failure must not fail the visitor's submission.
  notify(entry).catch((err) => console.error('notify failed:', err.message));
  send(res, 200, { ok: true });
}

function serveFile(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost');
  // A malformed percent-escape must answer 400, not throw and take the process down.
  let path;
  try { path = normalize(decodeURIComponent(url.pathname)); }
  catch { res.writeHead(400); return res.end(); }
  let file = join(root, path);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    return existsSync(join(root, '404.html')) ? createReadStream(join(root, '404.html')).pipe(res) : res.end('Not found');
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  const pathname = (req.url ?? '/').split('?')[0];
  if (pathname === '/api/inquiry') {
    if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
    return handleInquiry(req, res).catch(() => fail(res, 'server'));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveFile(req, res);
}).listen(port, host, () => console.log(`http://${host}:${port}/  (mail notification: ${mailer ? 'on' : 'off'})`));
