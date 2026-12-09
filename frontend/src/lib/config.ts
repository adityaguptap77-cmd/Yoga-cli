const vercelHost =
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.NEXT_PUBLIC_VERCEL_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL;

/** Public address of this website, with no trailing slash. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
).replace(/\/+$/, '');

/** Where the backend API lives at runtime (injected by Vercel service binding or .env.local). */
export function getBackendUrl(): string {
  return (process.env.BACKEND_URL || 'http://localhost:4000').replace(/\/+$/, '');
}

export const DEFAULT_OG_IMAGE = '/img/og-default.jpg';
