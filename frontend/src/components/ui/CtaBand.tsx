import Link from 'next/link';
import Icon from './Icon';
import { buildWhatsAppHref } from '@/lib/whatsapp';

interface CtaBandProps {
  title?: string;
  text?: string;
  whatsapp?: string;
  phone?: string;
}

export default function CtaBand({
  title = 'Begin at a pace that honours your body.',
  text = 'Whether you are seeking therapeutic yoga, hormonal support, or a restorative sound bath, Neha will help you find the right starting point.',
  whatsapp,
  phone,
}: CtaBandProps) {
  const wa = buildWhatsAppHref(whatsapp, phone);

  return (
    <section className="section-tight" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-band">
          <div>
            <span className="eyebrow" style={{ color: '#e4cfa9' }}>Begin Your Practice</span>
            <h2 id="cta-title">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-bronze" href="/contact">Book a Session</Link>
            {wa.external ? (
              <a className="btn btn-light" href={wa.href} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> Chat on WhatsApp
              </a>
            ) : (
              <Link className="btn btn-light" href="/services">Explore Sessions</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
