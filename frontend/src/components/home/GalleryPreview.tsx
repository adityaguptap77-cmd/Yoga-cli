import Link from 'next/link';
import type { GalleryItem } from '@/lib/types';
import Icon from '@/components/ui/Icon';

export default function GalleryPreview({ items }: { items: GalleryItem[] }) {
  const previewItems = items.slice(0, 3);

  return (
    <section className="section section-sand" aria-labelledby="gallery-preview-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Inside the Sanctuary</span>
            <h2 id="gallery-preview-title">A glimpse of our practice</h2>
          </div>
          <p>Explore moments from our yoga sessions, sound baths, and workshops.</p>
        </div>

        {previewItems.length ? (
          <div className="gallery-grid home-gallery-grid">
            {previewItems.map((item) => (
              <figure key={item.id} className="gallery-item">
                <Link className="gallery-media" href="/gallery" aria-label={`View ${item.title} in the gallery`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" width={800} height={600} />
                </Link>
                <figcaption className="gallery-cap">
                  <span className="gallery-cat">{item.category}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="empty-panel">Gallery photos will be added soon.</p>
        )}

        <p className="gallery-preview-link">
          <Link className="btn btn-ghost" href="/gallery">
            See the full gallery <Icon name="arrow" size={17} />
          </Link>
        </p>
      </div>
    </section>
  );
}
