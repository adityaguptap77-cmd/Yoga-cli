'use client';

import { useState } from 'react';
import type { GalleryItem } from '@/lib/types';

const CATEGORIES = ['All', 'Sound Healing', 'Yoga Therapy', 'Workshops', 'Sanctuary'] as const;

export default function GallerySection({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>('All');
  const visible = active === 'All' ? items : items.filter((g) => g.category === active);

  return (
    <section className="section section-sand" aria-label="Browse gallery images">
      <div className="container">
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
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" width={800} height={600} />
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
