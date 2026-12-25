const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const config = require('./config');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error');

function createApp() {
  const app = express();
  app.set('trust proxy', config.trustProxy);
  app.disable('x-powered-by');

  app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    hsts: config.isProd && config.siteUrl.startsWith('https://'),
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  }));
  app.use(cors({
    origin(origin, cb) {
      // Same-origin requests and server-to-server calls send no Origin header.
      if (!origin || config.corsOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true,
  }));
  app.use(compression());
  app.use(cookieParser());

  // Uploaded images (blog covers, gallery photos, founder photo). The frontend proxies /uploads to here.
  app.use('/uploads', express.static(config.uploadDir, {
    dotfiles: 'ignore',
    index: false,
    maxAge: config.isProd ? '30d' : 0,
    immutable: config.isProd,
    fallthrough: true,
    setHeaders(res) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
    },
  }));

  app.get('/', (req, res) => res.json({ ok: true, service: 'yovana-yoga-api' }));
  app.use('/api', routes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
