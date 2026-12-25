const config = require('./config');
const db = require('./db');
const { createApp } = require('./app');
const { seedBlogs, seedReviews, seedGallery } = require('./services/seed.service');
const settingsModel = require('./models/settings.model');
const mailer = require('./services/mailer');

const seeded = seedBlogs();
const seededReviews = seedReviews();
const seededGallery = seedGallery();
const app = createApp();

if (require.main === module) {
  const server = app.listen(config.port, () => {
    console.log(`\n  ${settingsModel.get().site_name} API is running at http://localhost:${config.port}/api`);
    console.log(`  Health check: http://localhost:${config.port}/api/health`);
    console.log(`  Admin sign-in: ${config.admin.email}`);
    if (config.admin.usingDefaultPassword) {
      console.log('  WARNING: ADMIN_PASSWORD is not set, so the default password "ChangeMe123!" is in use. Set one in .env.');
    } else if (config.admin.weakPassword) {
      console.log('  WARNING: ADMIN_PASSWORD is shorter than 10 characters. Use a stronger password before deploying.');
    }
    console.log(`  Email (SMTP): ${mailer.isConfigured() ? 'configured' : 'NOT configured. Leads are saved, but no emails will be sent'}`);
    console.log(`  Website address (for email links and CORS): ${config.siteUrl}`);
    if (seeded) console.log(`  Seeded ${seeded} starter blog posts.`);
    if (seededReviews) console.log(`  Seeded ${seededReviews} starter reviews.`);
    if (seededGallery) console.log(`  Seeded ${seededGallery} starter gallery items.`);
    console.log('');
  });

  function shutdown() {
    server.close(() => {
      try { db.close(); } catch { /* ignore */ }
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  }
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = app;
