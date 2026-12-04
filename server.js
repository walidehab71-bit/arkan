// Arkan Real Estate - client request form + owner admin list. Node built-ins + pg (optional).
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'arkan123';
const PHONE = process.env.PHONE || '01113243107';
const DATA = path.join(__dirname, 'data.json');
const FILES = { '/': 'index.html', '/index.html': 'index.html', '/admin': 'admin.html', '/admin.html': 'admin.html', '/style.css': 'style.css', '/logo.png': 'logo.png', '/icon.png': 'icon.png', '/devs.js': 'devs.js', '/pro.css': 'pro.css' };
const TYPES = { png: 'image/png', html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'application/javascript; charset=utf-8' };

// ---- storage: Postgres when DATABASE_URL is set, else a JSON file ----
let pool = null, mem = {};
const store = {
  async init() {
    if (process.env.DATABASE_URL) {
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'arkan123';
const PHONE = process.env.PHONE || '01113243107';
const DATA = path.join(__dirname, 'data.json');
const FILES = { '/': 'index.html', '/index.html': 'index.html', '/admin': 'admin.html', '/admin.html': 'admin.html', '/style.css': 'style.css', '/logo.png': 'logo.png', '/icon.png': 'icon.png', '/devs.js': 'devs.js', '/pro.css': 'pro.css' };
const TYPES = { png: 'image/png', html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'application/javascript; charset=utf-8' };

// ---- storage: Postgres when DATABASE_URL is set, else a JSON file ----
let pool = null, mem = {};
const store = {
  async init() {
    if (process.env.DATABASE_URL) {
      const { Pool } = require('pg');
      pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: false } });
      await pool.query('CREATE TABLE IF NOT EXISTS kv (k text PRIMARY KEY, v text NOT NULL)');
    } else { try { mem = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch (e) { mem = {}; } }
  },
  async get(k) { if (pool) { const r = await pool.query('SELECT v FROM kv WHERE k=$1', [k]); return r.rows[0] ? r.rows[0].v : null; } return mem[k] === undefined ? null : mem[k]; },
  async set(k, v) { if (pool) { await pool.query('INSERT INTO kv(k,v) VALUES($1,$2) ON CONFLICT (k) DO UPDATE SET v=$2', [k, v]); } else { mem[k] = v; fs.writeFileSync(DATA, JSON.stringify(mem)); } },
  async del(k) { if (pool) { await pool.query('DELETE FROM kv WHERE k=$1', [k]); } else { delete mem[k]; fs.writeFileSync(DATA, JSON.stringify(mem)); } }
};
async function getReqs() { const v = await store.get('requests'); return v ? JSON.parse(v) : []; }
const saveReqs = (p) => store.set('requests', JSON.stringify(p));

// ---- auth: signed token, survives restarts ----
const sign = (s) => crypto.createHmac('sha256', ADMIN_PASSWORD).update(s).digest('hex');
const TOKEN = () => sign('arkan-admin');
function isAdmin(req) { const m = /(?:^|;\s*)tok=([a-f0-9]+)/.exec(req.headers.cookie || ''); if (!m) return false; const a = Buffer.from(m[1]), b = Buffer.from(TOKEN()); return a.length === b.length && crypto.timingSafeEqual(a, b); }
const fails = {};
function limited(ip) { const f = fails[ip]; return f && f.n >= 8 && Date.now() - f.t < 15 * 60000; }

const str = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const TYPES_OK = ['villa', 'apartment', 'studio', 'duplex', 'penthouse', 'chalet', 'townhouse', 'twin', 'standalone'];
const AREAS_OK = ['north-coast', 'new-alamein', 'new-cairo', 'new-capital', 'ain-sokhna', 'cairo-giza', 'other'];
const DEVS_OK = ['tmg', 'palmhills', 'emaar', 'sodic', 'hap', 'orascom', 'ora', 'tatweer', 'mountainview', 'lavista', 'hydepark', 'g', 'modon'];
const SIDES_OK = ['sea', 'inland'];
const TIMING_OK = ['ready', '6m', '1y', '2y', 'flex'];
const subs = {};
function body(req, max) {
  return new Promise((ok, no) => { let n = 0; const c = []; req.on('data', d => { n += d.length; if (n > max) { no(new Error('big')); req.destroy(); } else c.push(d); }); req.on('end', () => { try { ok(JSON.parse(Buffer.concat(c).toString() || '{}')); } catch (e) { no(e); } }); });
}
const send = (res, code, obj, extra) => { res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra || {})); res.end(JSON.stringify(obj)); };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x'), p = url.pathname, ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    if (req.method === 'GET' && (p === '/sahel' || p === '/sahel.html')) { res.writeHead(302, { Location: '/#nc' }); return res.end(); }
    if (req.method === 'GET' && p === '/robots.txt') { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://arkan-c1p2.onrender.com/sitemap.xml\n'); }
    if (req.method === 'GET' && p === '/sitemap.xml') { res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' }); return res.end('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://arkan-c1p2.onrender.com/</loc></url></urlset>'); }
    if (req.method === 'GET' && process.env.GSC_TOKEN && p === '/' + String(process.env.GSC_TOKEN).replace(/[^\w.-]/g, '') + '.html' && /^\/google/.test(p)) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end('google-site-verification: ' + p.slice(1)); }
    if (req.method === 'GET' && FILES[p]) {
      const f = FILES[p], ext = f.split('.').pop();
      res.writeHead(200, { 'Content-Type': TYPES[ext], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      if (ext === 'png') return res.end(Buffer.from(fs.readFileSync(path.join(__dirname, f.replace('.png', '.b64')), 'utf8'), 'base64'));
      let txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
      if (ext === 'html' && f !== 'admin.html') txt = txt.replace('<!--GSC-->', process.env.GSC_TOKEN ? '<meta name="google-site-verification" content="' + String(process.env.GSC_TOKEN).replace(/[^\w-]/g, '') + '">' : '');
      return res.end(txt);
    }
    if (req.method === 'GET' && p === '/api/info') return send(res, 200, { phone: PHONE });
    if (req.method === 'POST' && p === '/api/request') {
      const b = await body(req, 12000);
      if (b.website) return send(res, 200, { ok: true }); // honeypot
      const s = subs[ip] = (subs[ip] || []).filter(t => Date.now() - t < 10 * 60000);
      if (s.length >= 5) return send(res, 429, { error: 'many' });
      const phone = str(b.phone, 25), digits = phone.replace(/\D/g, '');
      if (!TYPES_OK.includes(b.type)) return send(res, 400, { error: 'type' });
      if (!/^[0-9+\-\s()]+$/.test(phone) || digits.length < 8 || digits.length > 15) return send(res, 400, { error: 'phone' });
      if (!str(b.budget, 60)) return send(res, 400, { error: 'budget' });
      if (!TIMING_OK.includes(b.timing)) return send(res, 400, { error: 'timing' });
      s.push(Date.now());
      const list = await getReqs();
      list.unshift({ num: list.length + 1, id: crypto.randomBytes(6).toString('hex'), type: b.type, budget: str(b.budget, 60), timing: str(b.timing, 60), phone, name: str(b.name, 80), area: AREAS_OK.includes(b.area) ? b.area : '', dev: DEVS_OK.includes(b.dev) ? b.dev : '', side: ['north-coast', 'new-alamein', 'ain-sokhna'].includes(b.area) && SIDES_OK.includes(b.side) ? b.side : '', message: String(b.message == null ? '' : b.message).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').trim().slice(0, 1500), status: 'new', created: Date.now() });
      await saveReqs(list.slice(0, 2000));
      return send(res, 200, { ok: true, num: list.length });
    }
    if (req.method === 'POST' && p === '/api/login') {
      if (limited(ip)) return send(res, 429, { error: 'many' });
      const b = await body(req, 5000);
      if (typeof b.password === 'string' && b.password.length === ADMIN_PASSWORD.length && crypto.timingSafeEqual(Buffer.from(b.password), Buffer.from(ADMIN_PASSWORD))) {
        delete fails[ip];
        return send(res, 200, { ok: true }, { 'Set-Cookie': `tok=${TOKEN()}; HttpOnly; Path=/; Max-Age=2592000; SameSite=Strict${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}` });
      }
      const f = fails[ip] = fails[ip] && Date.now() - fails[ip].t < 15 * 60000 ? fails[ip] : { n: 0, t: Date.now() }; f.n++; f.t = Date.now();
      return send(res, 401, { error: 'bad' });
    }
    if (p === '/api/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': 'tok=; Path=/; Max-Age=0' });
    if (p.startsWith('/api/admin')) {
      if (!isAdmin(req)) return send(res, 401, { error: 'auth' });
      if (req.method === 'GET' && p === '/api/admin/me') return send(res, 200, { ok: true, defaultPassword: !process.env.ADMIN_PASSWORD });
      if (req.method === 'GET' && p === '/api/admin/requests') return send(res, 200, { requests: await getReqs() });
      const rm = /^\/api\/admin\/requests\/([a-f0-9]+)$/.exec(p);
      if (rm && req.method === 'POST') {
        const b = await body(req, 1000), list = await getReqs(), x = list.find(q => q.id === rm[1]);
        if (!x) return send(res, 404, { error: 'none' });
        if (b.status === 'new' || b.status === 'done') x.status = b.status;
        await saveReqs(list); return send(res, 200, { requests: list });
      }
      if (rm && req.method === 'DELETE') { const list = (await getReqs()).filter(q => q.id !== rm[1]); await saveReqs(list); return send(res, 200, { requests: list }); }
      return send(res, 404, { error: 'none' });
    }
    send(res, 404, { error: 'none' });
  } catch (e) { console.error(e.message); send(res, 500, { error: 'server' }); }
});
store.init().then(() => server.listen(PORT, '0.0.0.0', () => console.log('Arkan running on port ' + PORT))).catch(e => { console.error('db init failed', e.message); process.exit(1); });
