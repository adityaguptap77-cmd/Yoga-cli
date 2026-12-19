const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.join(__dirname, '..', '..');
require('dotenv').config({ path: path.join(root, '.env'), quiet: true });
const isProd = process.env.NODE_ENV === 'production';
const port = parseInt(process.env.PORT, 10) || 4000;
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')).replace(/\/+$/, '');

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

const config = {
  root,
  isProd,
  port,
  /** Public address of the website (the frontend). Used for links inside emails. */
  siteUrl,
  /** Browsers allowed to call this API directly. The frontend normally proxies, so this is a safety net. */
  corsOrigins: (process.env.CORS_ORIGINS || siteUrl).split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean),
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
    password: process.env.ADMIN_PASSWORD || '',
    passwordConfigured: Boolean(process.env.ADMIN_PASSWORD),
    usingDefaultPassword: false,
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: String(process.env.SMTP_SECURE || '').toLowerCase() === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || '',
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
}

module.exports = config;
