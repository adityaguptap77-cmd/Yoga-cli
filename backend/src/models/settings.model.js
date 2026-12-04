const db = require('../db');

/** Editable from Admin > Settings. Everything here is public, so never put a secret in this list. */
const DEFAULTS = {
  site_name: 'Yovana Yog',
  tagline: 'Yoga Therapy, Sound Healing & Mindful Living',
  city: 'New Delhi',
  region: 'Delhi',
  address: '',
  phone: '',
  whatsapp: '',
  email: '',
  hours: 'Mon to Sat, 6:30 am to 8:00 pm',
  instagram: '',
  youtube: '',
  facebook: '',
  founder_name: 'Neha Sehgal',
  founder_title: 'Yoga Therapist & Sound Healer',
  founder_quote: 'True healing begins when we listen to the quiet wisdom of the body and the rhythm of our breath.',
  founder_bio:
    'I am Neha Sehgal, a certified Yoga Therapist and Sound Healer, and the founder of Yovana Yog. My work sits at the intersection of therapeutic yoga, conscious breathwork, and vibrational sound healing.\n\nOver years of teaching women, children, expecting mothers, and working professionals, I realised that most people do not need another intense workout—they need a safe, unhurried space where their body is understood and their nervous system can finally exhale.\n\nEvery session at Yovana Yog is personal, intuitive, and grounded in traditional practice—adapted thoughtfully for real bodies, real life stages, and modern stress.',
  founder_photo: '/img/neha-sehgal.jpg',
};

let cache = null;

function get() {
  if (cache) return cache;
  const rows = db.prepare('SELECT key, value FROM settings').all();
  cache = { ...DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
  return cache;
}

function save(values) {
  const upsert = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  db.transaction((entries) => {
    for (const [k, v] of entries) if (k in DEFAULTS) upsert.run(k, String(v ?? ''));
  })(Object.entries(values));
  cache = null;
}

module.exports = { DEFAULTS, get, save };
