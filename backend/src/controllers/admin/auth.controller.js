const config = require('../../config');
const { credentialsValid, createSession, destroySession } = require('../../middleware/auth');
const leadModel = require('../../models/lead.model');
const reviewModel = require('../../models/review.model');
const mailer = require('../../services/mailer');

function counts() {
  return { leads: leadModel.stats().leadsNew, reviews: reviewModel.pendingCount() };
}

exports.login = (req, res) => {
  if (!config.admin.password) {
    return res.status(503).json({ ok: false, message: 'Admin login is disabled because ADMIN_PASSWORD is not configured on the server.' });
  }
  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const { email, password } = body;
  if (!credentialsValid(email, password)) {
    return res.status(401).json({ ok: false, message: 'That email and password do not match.' });
  }
  const csrf = createSession(req, res);
  res.json({ ok: true, csrf, email: config.admin.email });
};

exports.logout = (req, res) => {
  destroySession(req, res);
  res.json({ ok: true });
};

/** Used by the admin app on every page load to confirm the session and fetch the CSRF token. */
exports.me = (req, res) => {
  res.json({
    ok: true,
    email: config.admin.email,
    csrf: req.admin.csrf,
    counts: counts(),
    smtpReady: mailer.isConfigured(),
    notifyTo: config.notifyTo,
    usingDefaultPassword: config.admin.usingDefaultPassword,
  });
};
