'use client';

import { useState } from 'react';
import type { GalleryItem } from '@/lib/types';

const CATEGORIES = ['All', 'Sound Healing', 'Yoga Therapy', 'Workshops', 'Sanctuary'] as const;

export default function GallerySection({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>('All');
  const visible = active === 'All' ? items : items.filter((g) => g.category === active);

  return (
    <section className="section section-sand" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Inside the Sanctuary</span>
            <h2 id="gallery-title">Sessions, Sound Baths &amp; Workshop Moments</h2>
          </div>
          <p>A glimpse into the calm, personal spaces where we practise yoga therapy, breathwork, and vibrational sound healing.</p>
        </div>

        <div className="gallery-filter" role="tablist" aria-label="Filter gallery by experience">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`filter-pill ${active === cat ? 'is-active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {visible.length ? <div className="gallery-grid">
          {visible.map((item) => (
            <figure key={item.id} className={`gallery-item ${active === 'All' && item.wide ? 'is-wide' : ''}`}>
              <div className="gallery-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.alt} loading="lazy" width={800} height={600} />
              </div>
              <figcaption className="gallery-cap">
                <span className="gallery-cat">{item.category}</span>
                <strong>{item.title}</strong>
                <p>{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div> : <p className="empty-panel">Gallery photos will be added soon.</p>}
      </div>
    </section>
  );
}
