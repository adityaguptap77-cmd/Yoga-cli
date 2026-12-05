'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import { buildWhatsAppHref } from '@/lib/whatsapp';

const NAV = [
  { href: '/services', label: 'Yoga & Sound' },
  { href: '/about', label: 'About' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/blog', label: 'Journal' },
];

export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="#1b2d24" />
      <circle cx="18" cy="18" r="14.5" fill="none" stroke="#c29e67" strokeWidth="0.75" strokeOpacity="0.65" />
      <path d="M18 7.5c3.2 3.8 4.1 7.8 0 14.5-4.1-6.7-3.2-10.7 0-14.5z" fill="#c29e67" />
      <path d="M8.5 14.5c4-.2 7.5 2.2 9.5 6.4-4.7 1.1-9.1.1-9.5-6.4z" fill="#7e8c6e" />
      <path d="M27.5 14.5c-4-.2-7.5 2.2-9.5 6.4 4.7 1.1 9.1.1 9.5-6.4z" fill="#7e8c6e" />
    </svg>
  );
}

export default function SiteHeader({ siteName, whatsapp, phone }: { siteName: string; whatsapp?: string; phone?: string }) {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const wa = buildWhatsAppHref(whatsapp, phone);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    const path = href.split('#')[0];
    return pathname === path || pathname.startsWith(path + '/');
  };

  const ariaCurrent = (href: string) => {
    if (!isActive(href)) return undefined;
    return 'page';
  };

  useEffect(() => {
    document.documentElement.classList.add('js');
    return () => document.documentElement.classList.remove('js');
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
    const onClick = (e: MouseEvent) => { if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const onChange = (m: MediaQueryListEvent) => { if (m.matches) setOpen(false); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`} id="site-header" ref={wrapRef}>
      <nav className="nav" aria-label="Main">
        <Link className="brand" href="/" aria-label={`${siteName} home`}>
          <BrandMark />
          <span>
            <span className="brand-name">{siteName}</span>
            <span className="brand-sub">Yoga &amp; Sound</span>
          </span>
        </Link>
        <ul className="nav-links">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={isActive(l.href) ? 'is-active' : ''} aria-current={ariaCurrent(l.href)}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <Link className="btn btn-primary btn-sm" href="/contact">Book a Session</Link>
        </div>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-open"><Icon name="menu" /></span>
          <span className="nav-toggle-close"><Icon name="close" /></span>
        </button>
      </nav>
      <div className="mobile-menu" id="mobile-menu">
        <ul>
          <li><Link href="/" className={pathname === '/' ? 'is-active' : ''} onClick={() => setOpen(false)}>Home</Link></li>
          {NAV.map((l) => (
            <li key={l.href}><Link href={l.href} className={isActive(l.href) ? 'is-active' : ''} aria-current={ariaCurrent(l.href)} onClick={() => setOpen(false)}>{l.label}</Link></li>
          ))}
        </ul>
        <div className="mobile-cta-row">
          <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>Book a Session</Link>
          {wa.external ? (
            <a href={wa.href} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" onClick={() => setOpen(false)}>
              <Icon name="whatsapp" size={18} /> WhatsApp Neha
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
