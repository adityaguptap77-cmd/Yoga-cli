import Link from 'next/link';
import Icon from '../ui/Icon';
import { LEGAL_LINKS } from '@/content/legal';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { Settings } from '@/lib/types';

export default function SiteFooter({ settings: s }: { settings: Settings }) {
  const year = new Date().getFullYear();
  const wa = buildWhatsAppHref(s.whatsapp, s.phone);
  const social = [
    { href: s.instagram, icon: 'instagram', label: 'Instagram' },
    { href: s.youtube, icon: 'youtube', label: 'YouTube' },
    { href: s.facebook, icon: 'facebook', label: 'Facebook' },
    { href: wa.external ? wa.href : '', icon: 'whatsapp', label: 'WhatsApp' },
  ].filter((x) => x.href);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/" aria-label={`${s.site_name} home`}>
            <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="17" fill="#f4efe6" />
              <path d="M18 7.5c3.2 3.8 4.1 7.8 0 14.5-4.1-6.7-3.2-10.7 0-14.5z" fill="#7c5840" />
              <path d="M8.5 14.5c4-.2 7.5 2.2 9.5 6.4-4.7 1.1-9.1.1-9.5-6.4z" fill="#5a684c" />
              <path d="M27.5 14.5c-4-.2-7.5 2.2-9.5 6.4 4.7 1.1 9.1.1 9.5-6.4z" fill="#5a684c" />
            </svg>
            <span>
              <span className="brand-name">{s.site_name}</span>
              <span className="brand-sub">{s.founder_name}</span>
            </span>
          </Link>
          <p>{s.tagline}. Therapeutic yoga, breathwork, and Himalayan sound healing in {s.city} &amp; live online.</p>
          {social.length ? (
            <ul className="social">
              {social.map((x) => (
                <li key={x.label}><a href={x.href} rel="noopener noreferrer" target="_blank" aria-label={x.label}><Icon name={x.icon} size={19} /></a></li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav className="footer-col" aria-label="Explore">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/services">Yoga Services</Link></li>
            <li><Link href="/services#sound-healing">Sound Healing</Link></li>
            <li><Link href="/about">About {s.founder_name}</Link></li>
            <li><Link href="/#gallery">Gallery</Link></li>
            <li><Link href="/reviews">Testimonials</Link></li>
            <li><Link href="/blog">Journal</Link></li>
            <li><Link href="/contact">Book / Enquire</Link></li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Legal">
          <h2>Policies</h2>
          <ul>
            {LEGAL_LINKS.map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2>Connect</h2>
          <ul className="contact-list">
            <li><Icon name="pin" size={18} /><span>{s.address ? `${s.address}, ` : ''}{s.city}, India</span></li>
            {s.phone ? <li><Icon name="phone" size={18} /><a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`}>{s.phone}</a></li> : null}
            {s.email ? <li><Icon name="mail" size={18} /><a href={`mailto:${s.email}`}>{s.email}</a></li> : null}
            <li><Icon name="clock" size={18} /><span>{s.hours}</span></li>
            <li>
              <Icon name="whatsapp" size={18} />
              {wa.external ? (
                <a href={wa.href} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              ) : (
                <Link href="/contact">Send a quick enquiry</Link>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-base">
        <p className="footer-note">
          Yoga therapy and sound healing support holistic wellbeing and are not a substitute for medical diagnosis or care. Please read our <Link href="/disclaimer">disclaimer</Link> and consult your doctor if you have a medical condition or are pregnant.
        </p>
        <p>&copy; {year} {s.site_name} · {s.founder_name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
