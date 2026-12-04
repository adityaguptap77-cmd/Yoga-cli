import Link from 'next/link';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { Service } from '@/lib/types';

export default function ServiceCard({
  s,
  detailed = false,
  index = 0,
  whatsapp,
  phone,
}: {
  s: Service;
  detailed?: boolean;
  index?: number;
  whatsapp?: string;
  phone?: string;
}) {
  const num = String(index + 1).padStart(2, '0');
  const wa = buildWhatsAppHref(
    whatsapp,
    phone,
    `Namaste Neha, I would like to enquire about ${s.title} at Yovana Yog.`,
  );

  return (
    <Reveal
      as="article"
      className={`service-card tint-${s.tint} ${s.featured && !detailed ? 'is-featured' : ''}`}
      index={index}
    >
      <div className="service-top">
        <div className="service-icon"><Icon name={s.icon} size={22} /></div>
        <span className="service-num" aria-hidden="true">{num}</span>
      </div>
      <h3>{s.title}</h3>
      <p>{s.blurb}</p>

      {detailed ? (
        <>
          <ul className="service-points">
            {s.points.map((pt) => (
              <li key={pt}><Icon name="check" size={16} /><span>{pt}</span></li>
            ))}
          </ul>
          <p className="service-for"><strong>Ideal for:</strong> {s.forWho}</p>
        </>
      ) : (
        <p className="service-for"><strong>For:</strong> {s.forWho}</p>
      )}

      <ul className="service-meta">
        <li>{s.duration}</li>
        <li>{s.format}</li>
      </ul>

      <div className="service-actions">
        <Link
          className={`btn btn-sm ${s.tint === 'forest' ? 'btn-bronze' : 'btn-primary'}`}
          href={`/contact?class=${encodeURIComponent(s.title)}`}
        >
          Book / Enquire
        </Link>
        {wa.external ? (
          <a
            className={`btn btn-sm ${s.tint === 'forest' ? 'btn-light' : 'btn-ghost'}`}
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={16} /> WhatsApp
          </a>
        ) : (
          <Link
            className={`text-link ${s.tint === 'forest' ? '' : ''}`}
            style={s.tint === 'forest' ? { color: '#e4cfa9' } : undefined}
            href={`/contact?class=${encodeURIComponent(s.title)}#enquiry`}
          >
            Quick enquiry <Icon name="arrow" size={16} />
          </Link>
        )}
      </div>
    </Reveal>
  );
}
