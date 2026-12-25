const fs = require('fs');
const os = require('os');
const path = require('path');

function normalizeUrl(raw, fallback) {
  const value = String(raw || '').trim().replace(/\/+$/, '');
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  const isLocal = /^(localhost|127\.0\.0\.1|\[\:\:1\])(:\d+)?(\/|$)/i.test(value);
  return `${isLocal ? 'http' : 'https'}://${value}`;
}

function parseTrustProxy(raw, fallback) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return fallback;
  const s = String(raw).trim();
  if (/^\d+$/.test(s)) return Number(s);
  if (s.toLowerCase() === 'false') return false;
  if (s.toLowerCase() === 'true') return 1;
  return s;
}

const root = path.join(__dirname, '..', '..');
require('dotenv').config({ path: path.join(root, '.env'), quiet: true });
const isProd = process.env.NODE_ENV === 'production';
const port = parseInt(process.env.PORT, 10) || 4000;
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = normalizeUrl(process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : ''), 'http://localhost:3000');

const rawOrigins = (process.env.CORS_ORIGINS || siteUrl)
  .split(',')
  .map((s) => normalizeUrl(s, ''))
  .filter(Boolean);
if (process.env.VERCEL_URL) rawOrigins.push(normalizeUrl(process.env.VERCEL_URL, ''));
const corsOrigins = [...new Set(rawOrigins.filter(Boolean))];

function isDirWritable(dir) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

const defaultDbDir = path.join(root, 'data');
const defaultUploadDir = path.join(root, 'uploads');
const rawAdminPassword = typeof process.env.ADMIN_PASSWORD === 'string' ? process.env.ADMIN_PASSWORD : '';
const smtpPort = parseInt(process.env.SMTP_PORT, 10) || 587;
const smtpSecureEnv = String(process.env.SMTP_SECURE || '').trim().toLowerCase();

const config = {
  root,
  isProd,
  port,
  trustProxy: parseTrustProxy(process.env.TRUST_PROXY, isProd || Boolean(process.env.VERCEL) ? 1 : 'loopback'),
  /** Public address of the website (the frontend). Used for links inside emails. */
  siteUrl,
  /** Browsers allowed to call this API directly. The frontend normally proxies, so this is a safety net. */
  corsOrigins,
  dbPath: process.env.DB_PATH
    ? path.resolve(root, process.env.DB_PATH)
    : isDirWritable(defaultDbDir)
      ? path.join(defaultDbDir, 'yovana.db')
      : path.join(os.tmpdir(), 'yovana.db'),
  uploadDir: process.env.UPLOAD_DIR
    ? path.resolve(root, process.env.UPLOAD_DIR)
    : isDirWritable(defaultUploadDir)
      ? defaultUploadDir
      : path.join(os.tmpdir(), 'uploads'),
  admin: {
    email: (process.env.ADMIN_EMAIL || 'admin@example.com').trim().toLowerCase(),
    password: rawAdminPassword.trim().length > 0 ? rawAdminPassword : '',
    passwordConfigured: rawAdminPassword.trim().length > 0,
    usingDefaultPassword: false,
    weakPassword: false,
  },
  smtp: {
    host: (process.env.SMTP_HOST || '').trim(),
    port: smtpPort,
    secure: smtpSecureEnv ? smtpSecureEnv === 'true' : smtpPort === 465,
    user: (process.env.SMTP_USER || '').trim(),
    pass: process.env.SMTP_PASS || '',
    from: (process.env.SMTP_FROM || '').trim(),
  },
  notifyTo: (process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL || '').trim(),
};

if (!config.admin.password) {
  if (isProd) {
    console.warn('[config] ADMIN_PASSWORD is not set in production; admin login is disabled until configured.');
  } else {
    config.admin.password = 'ChangeMe123!';
    config.admin.passwordConfigured = true;
    config.admin.usingDefaultPassword = true;
  }
} else if (config.admin.password.length < 10) {
  config.admin.weakPassword = true;
}

module.exports = config;
