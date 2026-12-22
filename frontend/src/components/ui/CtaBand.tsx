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
  title = 'Find the right place to begin.',
  text = 'Tell us what you’re looking for. We’ll help you choose a practice, format, and pace that feels right.',
  whatsapp,
  phone,
}: CtaBandProps) {
  const wa = buildWhatsAppHref(whatsapp, phone);

  return (
    <section className="section-tight" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-band">
          <div>
            <span className="eyebrow" style={{ color: '#e4cfa9' }}>Your next step</span>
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
