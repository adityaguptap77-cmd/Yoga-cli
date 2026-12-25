/**
 * Seeds starter blogs, reviews, and gallery items when their records have not been set up.
 * Runs automatically on server start, or manually with `npm run seed`.
 */
const blogModel = require('../models/blog.model');
const reviewModel = require('../models/review.model');
const galleryModel = require('../models/gallery.model');
const db = require('../db');
const { renderMarkdown } = require('./markdown');
const { readingMinutes } = require('../utils/helpers');
const { POSTS } = require('../seeds/blog-posts');
const { REVIEWS } = require('../seeds/reviews');
const { GALLERY_ITEMS } = require('../seeds/gallery-items');

function seedBlogs() {
  const alreadySeeded = db.prepare('SELECT 1 FROM app_migrations WHERE key = ?').get('seed_blogs_v1');
  if (alreadySeeded) return 0;
  return db.transaction(() => {
    let seeded = 0;
    if (blogModel.countAll() === 0) {
      const base = Date.now();
      POSTS.forEach((p, i) => {
        const publishedAt = new Date(base - (POSTS.length - i) * 4 * 86400000).toISOString().replace('T', ' ').slice(0, 19);
        blogModel.create({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          content_md: p.content_md,
          content_html: renderMarkdown(p.content_md),
          cover_image: p.cover_image,
          cover_alt: p.cover_alt,
          meta_title: p.meta_title,
          meta_description: p.meta_description,
          keywords: p.keywords,
          faqs: JSON.stringify(p.faqs),
          author: 'Neha Sehgal · Yovana Yog',
          category: p.category,
          status: 'published',
          reading_minutes: readingMinutes(p.content_md),
          published_at: publishedAt,
        });
      });
      seeded = POSTS.length;
    }
    db.prepare('INSERT INTO app_migrations (key) VALUES (?)').run('seed_blogs_v1');
    return seeded;
  })();
}

function seedReviews() {
  const alreadySeeded = db.prepare('SELECT 1 FROM app_migrations WHERE key = ?').get('seed_reviews_v1');
  if (alreadySeeded) return 0;
  return db.transaction(() => {
    let seeded = 0;
    const count = db.prepare('SELECT COUNT(*) AS n FROM reviews').get().n;
    if (count === 0) {
      REVIEWS.forEach((r) => {
        reviewModel.create(r, 'approved', 'seed');
      });
      seeded = REVIEWS.length;
    }
    db.prepare('INSERT INTO app_migrations (key) VALUES (?)').run('seed_reviews_v1');
    return seeded;
  })();
}

function seedGallery() {
  const alreadySeeded = db.prepare('SELECT 1 FROM app_migrations WHERE key = ?').get('seed_gallery_v1');
  if (alreadySeeded) return 0;
  return db.transaction(() => {
    let seeded = 0;
    if (galleryModel.countAll() === 0) {
      GALLERY_ITEMS.forEach((item, index) => {
        galleryModel.create({ ...item, status: 'published', sort_order: index });
      });
      seeded = GALLERY_ITEMS.length;
    }
    db.prepare('INSERT INTO app_migrations (key) VALUES (?)').run('seed_gallery_v1');
    return seeded;
  })();
}

if (require.main === module) {
  const n = seedBlogs();
  const rn = seedReviews();
  const gn = seedGallery();
  console.log(n ? `Seeded ${n} blog posts.` : 'Blogs already exist, nothing seeded.');
  console.log(rn ? `Seeded ${rn} reviews.` : 'Reviews already exist, nothing seeded.');
  console.log(gn ? `Seeded ${gn} gallery items.` : 'Gallery already seeded, nothing seeded.');
}

module.exports = { seedBlogs, seedReviews, seedGallery };
