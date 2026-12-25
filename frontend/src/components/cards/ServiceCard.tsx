'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { Service } from '@/lib/types';

export default function ServiceCard({
  s,
  index = 0,
  whatsapp,
  phone,
}: {
  s: Service;
  index?: number;
  whatsapp?: string;
  phone?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const frontBtnRef = useRef<HTMLButtonElement | null>(null);
  const detailsId = `service-details-${s.slug}`;
  const wa = buildWhatsAppHref(
    whatsapp,
    phone,
    `Namaste Neha, I would like to enquire about ${s.title} at Yovana Yog.`,
  );

  return (
    <Reveal
      as="article"
      className={`service-card tint-${s.tint} ${s.featured ? 'is-featured' : ''} ${flipped ? 'is-flipped' : ''}`}
      index={index}
    >
      <div className="service-flip">
        <button
          ref={frontBtnRef}
          className="service-face service-front"
          type="button"
          aria-expanded={flipped}
          aria-controls={detailsId}
          aria-label={`Show details for ${s.title}`}
          onClick={() => setFlipped(true)}
          inert={flipped}
        >
          <span className="service-front-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="service-image" src={s.image || '/img/hero-sanctuary.jpg'} alt={s.imageAlt || `${s.title} session at Yovana Yog`} loading="lazy" />
          </span>
          <span className="service-content">
            <span className="service-top">
              <span className="service-category">{s.category || 'Yoga'}</span>
            </span>
            <span className="service-title">{s.title}</span>
            <span className="service-blurb">{s.blurb}</span>
            <span className="service-meta">
              <span>{s.duration}</span>
              <span>{s.format}</span>
            </span>
            <span className="service-flip-hint">Tap to explore this session <span aria-hidden="true">↗</span></span>
          </span>
        </button>

        <div className="service-face service-back" id={detailsId} aria-hidden={!flipped} inert={!flipped}>
          <div className="service-content">
            <div className="service-top">
              <span className="service-category">{s.category || 'Yoga'}</span>
            </div>
            <h3>{s.title}</h3>
            <ul className="service-meta">
              <li>{s.duration}</li>
              <li>{s.format}</li>
            </ul>
            <ul className="service-points">
              {s.points.map((pt) => (
                <li key={pt}><Icon name="check" size={16} /><span>{pt}</span></li>
              ))}
            </ul>
            <p className="service-for"><strong>Ideal for:</strong> {s.forWho}</p>
            <div className="service-actions">
              <Link className="btn btn-sm btn-primary" href={`/contact?class=${encodeURIComponent(s.title)}`}>
                Book / Enquire
              </Link>
              {wa.external ? (
                <a className="btn btn-sm btn-ghost" href={wa.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={16} /> WhatsApp
                </a>
              ) : null}
            </div>
            <button
              className="service-return"
              type="button"
              onClick={() => {
                setFlipped(false);
                window.requestAnimationFrame(() => frontBtnRef.current?.focus({ preventScroll: true }));
              }}
            >
              Back to photo
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
