import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/site.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { getSettings } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.site_name} — ${s.tagline}`, template: `%s | ${s.site_name}` },
    description: s.tagline,
    applicationName: s.site_name,
    icons: { icon: '/img/favicon.svg', apple: '/img/apple-touch-icon.png' },
    other: { 'theme-color': '#f4efe6' },
  };
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Tiro+Devanagari+Hindi&display=swap"
        />
      </head>
      <body>
        <ScrollToTop />
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader siteName={settings.site_name} whatsapp={settings.whatsapp} phone={settings.phone} />
        <main id="main">{children}</main>
        <SiteFooter settings={settings} />
        <FloatingWhatsApp whatsapp={settings.whatsapp} phone={settings.phone} founderName={settings.founder_name} />
      </body>
    </html>
  );
}
