const express = require('express');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// Load .env if present (without external dependencies)
const ENV_PATH = path.join(__dirname, '.env');
if (fs.existsSync(ENV_PATH)) {
  const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim();
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}

const PORT = Number(process.env.PORT) || 8765;
const OWNER_EMAIL = (process.env.OWNER_EMAIL || 'purushottampandey74@gmail.com').toLowerCase();
const OWNER_NAME = process.env.OWNER_NAME || 'Shri Ram Darshan Owner';
const COOKIE_NAME = 'srdy_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure SESSION_SECRET and OWNER_PASSWORD exist in .env for persistent local/server runs
let SESSION_SECRET = process.env.SESSION_SECRET;
let INITIAL_OWNER_PASSWORD = process.env.OWNER_PASSWORD;
if (!SESSION_SECRET || !INITIAL_OWNER_PASSWORD) {
  let envUpdates = [];
  if (!SESSION_SECRET) {
    SESSION_SECRET = crypto.randomBytes(32).toString('hex');
    process.env.SESSION_SECRET = SESSION_SECRET;
    envUpdates.push(`SESSION_SECRET=${SESSION_SECRET}`);
  }
  if (!INITIAL_OWNER_PASSWORD) {
    INITIAL_OWNER_PASSWORD = crypto.randomBytes(9).toString('base64url');
    process.env.OWNER_PASSWORD = INITIAL_OWNER_PASSWORD;
    envUpdates.push(`OWNER_EMAIL=${OWNER_EMAIL}`);
    envUpdates.push(`OWNER_PASSWORD=${INITIAL_OWNER_PASSWORD}`);
  }
  fs.appendFileSync(ENV_PATH, (fs.existsSync(ENV_PATH) ? '\n' : '') + envUpdates.join('\n') + '\n');
}

// Initialize SQLite database
const db = new DatabaseSync(path.join(DATA_DIR, 'yatra.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS owners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref_code TEXT UNIQUE NOT NULL,
    circuit_id TEXT NOT NULL,
    circuit_name TEXT NOT NULL,
    tier_id TEXT NOT NULL,
    tier_name TEXT NOT NULL,
    arrival_date TEXT NOT NULL,
    departure_date TEXT NOT NULL,
    pickup_city TEXT NOT NULL,
    travelers INTEGER NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    special_notes TEXT DEFAULT '',
    additional_visitors TEXT DEFAULT '[]',
    referral_code TEXT DEFAULT '',
    total_amount INTEGER NOT NULL,
    deposit_amount INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    reviewed_by TEXT DEFAULT NULL,
    reviewed_at TEXT DEFAULT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, keyHex] = String(storedHash).split(':');
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

// Seed authorized owner account if not already present
const existingOwner = db.prepare('SELECT id FROM owners WHERE email = ?').get(OWNER_EMAIL);
if (!existingOwner) {
  db.prepare('INSERT INTO owners (email, name, password_hash) VALUES (?, ?, ?)').run(
    OWNER_EMAIL,
    OWNER_NAME,
    hashPassword(INITIAL_OWNER_PASSWORD)
  );
}

// Signed HttpOnly session helpers
function signSession(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifySession(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    if (!payload.email || payload.role !== 'owner') return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      cookies[k] = v;
    }
  }
  return cookies;
}

function requireOwnerAuth(req, res, next) {
  const cookies = parseCookies(req);
  const session = verifySession(cookies[COOKIE_NAME]);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized. Owner login required.' });
  }
  req.owner = session;
  next();
}

const app = express();
app.use(express.json({ limit: '100kb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const owner = db.prepare('SELECT id, email, name, password_hash FROM owners WHERE email = ?').get(email);
  if (!owner || !verifyPassword(password, owner.password_hash)) {
    return res.status(401).json({ error: 'Invalid owner credentials.' });
  }

  const token = signSession({
    ownerId: owner.id,
    email: owner.email,
    name: owner.name,
    role: 'owner',
    exp: Date.now() + SESSION_TTL_MS,
  });

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_TTL_MS,
    path: '/',
  });

  res.json({
    authenticated: true,
    owner: { email: owner.email, name: owner.name },
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/auth/me', requireOwnerAuth, (req, res) => {
  res.json({
    authenticated: true,
    owner: { email: req.owner.email, name: req.owner.name },
  });
});

// Public booking submission (always forced to 'pending')
app.post('/api/bookings', (req, res) => {
  const b = req.body || {};
  const required = ['circuitId', 'circuitName', 'tierId', 'tierName', 'arrivalDate', 'departureDate', 'pickupCity', 'fullName', 'email', 'phone'];
  for (const field of required) {
    if (!String(b[field] || '').trim()) {
      return res.status(400).json({ error: `Missing required field: ${field}` });
    }
  }

  const travelers = Math.max(1, Math.min(20, Number(b.travelers) || 1));
  const totalAmount = Math.max(0, Math.round(Number(b.totalAmount) || 0));
  const depositAmount = Math.max(0, Math.round(Number(b.depositAmount) || 0));
  const refCode = `SRDY-2026-${crypto.randomInt(100000, 999999)}`;

  const additionalVisitors = Array.isArray(b.additionalVisitors)
    ? JSON.stringify(b.additionalVisitors.map((v) => String(v || '').trim()).filter(Boolean))
    : '[]';

  const stmt = db.prepare(`
    INSERT INTO bookings (
      ref_code, circuit_id, circuit_name, tier_id, tier_name,
      arrival_date, departure_date, pickup_city, travelers,
      full_name, email, phone, special_notes, additional_visitors,
      referral_code, total_amount, deposit_amount, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
  `);

  const result = stmt.run(
    refCode,
    String(b.circuitId).trim(),
    String(b.circuitName).trim(),
    String(b.tierId).trim(),
    String(b.tierName).trim(),
    String(b.arrivalDate).trim(),
    String(b.departureDate).trim(),
    String(b.pickupCity).trim(),
    travelers,
    String(b.fullName).trim(),
    String(b.email).trim(),
    String(b.phone).trim(),
    String(b.specialNotes || '').trim(),
    additionalVisitors,
    String(b.referralCode || '').trim().toUpperCase(),
    totalAmount,
    depositAmount
  );

  res.status(201).json({
    id: result.lastInsertRowid,
    refCode,
    status: 'pending',
    message: 'Booking request received and pending owner approval.',
  });
});

// Protected Admin & Approval Routes
app.get('/api/admin/bookings', requireOwnerAuth, (req, res) => {
  const statusFilter = String(req.query.status || '').trim().toLowerCase();
  let rows;
  if (['pending', 'approved', 'rejected'].includes(statusFilter)) {
    rows = db.prepare('SELECT * FROM bookings WHERE status = ? ORDER BY id DESC').all(statusFilter);
  } else {
    rows = db.prepare('SELECT * FROM bookings ORDER BY id DESC').all();
  }
  res.json({ bookings: rows });
});

app.patch('/api/admin/bookings/:id/status', requireOwnerAuth, (req, res) => {
  const id = Number(req.params.id);
  const status = String(req.body?.status || '').trim().toLowerCase();

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid booking ID.' });
  }
  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Status must be approved or rejected.' });
  }

  const existing = db.prepare('SELECT id, ref_code, status FROM bookings WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Booking not found.' });
  }

  db.prepare(`
    UPDATE bookings
    SET status = ?, reviewed_by = ?, reviewed_at = datetime('now')
    WHERE id = ?
  `).run(status, req.owner.email, id);

  const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
  res.json({ booking: updated });
});

// Serve static files (excluding .env, data/, server.js, package*.json)
app.use((req, res, next) => {
  const blocked = ['/server.js', '/package.json', '/package-lock.json', '/.env', '/.gitignore'];
  if (blocked.includes(req.path) || req.path.startsWith('/data/')) {
    return res.status(404).send('Not found');
  }
  next();
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Shri Ram Darshan Yatra server running at http://localhost:${PORT}`);
});
