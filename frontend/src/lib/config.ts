const vercelHost =
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.NEXT_PUBLIC_VERCEL_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL;

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
).trim().replace(/\/+$/, '');

/** Public address of this website, with no trailing slash. */
export const SITE_URL = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : `https://${rawSiteUrl}`;

/** Where the backend API lives at runtime (injected by Vercel service binding or .env.local). */
export function getBackendUrl(): string {
  const raw = (process.env.BACKEND_URL || 'http://localhost:4000').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

export const DEFAULT_OG_IMAGE = '/img/og-default.jpg';
