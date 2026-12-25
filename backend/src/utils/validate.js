const { INTERESTS, LEVELS, MODES, TIMES } = require('../constants/options');

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,79}$/u;

function clean(value, max) {
  const str = typeof value === 'string' || typeof value === 'number' ? String(value) : '';
  return str
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, max);
}

/** Normalise an Indian mobile number to 10 digits, or return '' if invalid. */
function normalisePhone(input) {
  let digits = String(typeof input === 'string' || typeof input === 'number' ? input : '').replace(/\D/g, '');
  if (digits.length === 14 && digits.startsWith('0091')) digits = digits.slice(4);
  else if (digits.length === 13 && digits.startsWith('910')) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

function parseRating(value) {
  const s = typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';
  return /^[1-5]$/.test(s) ? Number(s) : NaN;
}

function validateLead(body = {}) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const errors = {};
  const data = {
    name: clean(b.name, 80).replace(/\s+/g, ' '),
    phone: '',
    email: clean(b.email, 120).toLowerCase(),
    interest: clean(b.interest, 60),
    level: clean(b.level, 40),
    mode: clean(b.mode, 40),
    preferred_time: clean(b.preferred_time, 40),
    message: clean(b.message, 600),
  };

  if (!NAME_RE.test(data.name)) errors.name = 'Please enter your name (letters only, at least 2 characters).';

  data.phone = normalisePhone(b.phone);
  if (!data.phone) errors.phone = 'Enter a valid 10-digit Indian mobile number.';

  if (!EMAIL_RE.test(data.email) || data.email.length > 120) errors.email = 'Enter a valid email address.';

  if (!INTERESTS.includes(data.interest)) errors.interest = 'Choose a class from the list.';
  if (!LEVELS.includes(data.level)) errors.level = 'Choose your experience level.';
  if (!MODES.includes(data.mode)) errors.mode = 'Choose how you would like to attend.';
  if (!TIMES.includes(data.preferred_time)) errors.preferred_time = 'Choose a preferred time.';

  const consent = b.consent === true || b.consent === 'true' || b.consent === 'on' || b.consent === '1';
  if (!consent) errors.consent = 'Please agree so we can contact you about your class.';

  return { ok: Object.keys(errors).length === 0, errors, data };
}

function validateReview(body = {}) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const errors = {};
  const data = {
    name: clean(b.name, 60).replace(/\s+/g, ' '),
    city: clean(b.city, 60),
    rating: parseRating(b.rating),
    body: clean(b.body, 700),
  };
  if (!NAME_RE.test(data.name)) errors.name = 'Please enter your name.';
  if (!(data.rating >= 1 && data.rating <= 5)) errors.rating = 'Choose a rating from 1 to 5.';
  if (data.body.length < 20) errors.body = 'Please write at least a couple of sentences (20+ characters).';
  return { ok: Object.keys(errors).length === 0, errors, data };
}

module.exports = { validateLead, validateReview, normalisePhone, parseRating, clean, EMAIL_RE };
