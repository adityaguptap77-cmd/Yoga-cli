const config = require('../config');
const sessionModel = require('../models/session.model');
const { sha256, randomToken, safeEqual } = require('../utils/helpers');

const COOKIE = 'yy_admin';
const SESSION_HOURS = 12;

function isHttpsRequest(req) {
  const proto = String((req && req.get && req.get('x-forwarded-proto')) || '').split(',')[0].trim().toLowerCase();
  return Boolean(req && (req.secure || proto === 'https')) || config.siteUrl.startsWith('https://');
}

function cookieOptions(req) {
  return {
    httpOnly: true,
    sameSite: 'strict',
    secure: config.isProd && isHttpsRequest(req),
    path: '/',
    maxAge: SESSION_HOURS * 3600 * 1000,
  };
}

function credentialsValid(email, password) {
  if (!config.admin.password) return false;
  if (typeof email !== 'string' || typeof password !== 'string') return false;
  if (email.length > 254 || password.length > 256) return false;
  const emailOk = safeEqual(email.trim().toLowerCase(), config.admin.email);
  const passOk = safeEqual(password, config.admin.password);
  return emailOk && passOk;
}

function createSession(req, res) {
  const token = randomToken(32);
  const csrf = randomToken(16);
  sessionModel.create(sha256(token), csrf, Date.now() + SESSION_HOURS * 3600 * 1000);
  res.cookie(COOKIE, token, cookieOptions(req));
  return csrf;
}

function destroySession(req, res) {
  const token = req.cookies && req.cookies[COOKIE];
  if (typeof token === 'string' && token) sessionModel.remove(sha256(token));
  res.clearCookie(COOKIE, {
    httpOnly: true,
    sameSite: 'strict',
    secure: config.isProd && isHttpsRequest(req),
    path: '/',
  });
}

function loadSession(req) {
  const token = req.cookies && req.cookies[COOKIE];
  return typeof token === 'string' && token ? sessionModel.find(sha256(token)) : null;
}

/** Gate for every admin route except login. Answers 401 as JSON so the frontend can redirect. */
function requireAdmin(req, res, next) {
  const session = loadSession(req);
  if (!session) return res.status(401).json({ ok: false, message: 'Please sign in to continue.' });
  req.admin = session;
  next();
}

/** Checks the CSRF token (sent in the X-CSRF-Token header) on state-changing admin requests. */
function verifyCsrf(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const sent = req.get('x-csrf-token') || '';
  if (!req.admin || !sent || !safeEqual(sent, req.admin.csrf)) {
    return res.status(403).json({ ok: false, message: 'Your session token did not match, so nothing was changed. Refresh the page and try again.' });
  }
  next();
}

module.exports = { requireAdmin, verifyCsrf, credentialsValid, createSession, destroySession, loadSession };
