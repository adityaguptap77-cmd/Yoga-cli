import Link from 'next/link';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { SOUND_HEALING_OFFERINGS } from '@/content/services';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export default function SoundHealingSection({ whatsapp, phone }: { whatsapp?: string; phone?: string }) {
  const waGeneral = buildWhatsAppHref(
    whatsapp,
    phone,
    'Namaste Neha, I would love to know more about Sound Healing sessions at Yovana Yog.',
  );

  return (
    <section className="section section-dark on-dark" id="sound-healing" aria-labelledby="sound-title">
      <div className="container">
        <div className="sound-showcase">
          <div>
            <span className="eyebrow">Vibrational Sound Work</span>
            <h2 id="sound-title">Sound Healing &amp; Himalayan Resonance</h2>
            <p className="lede">
              When the mind is too tired to meditate through effort, acoustic resonance offers another doorway. Using handcrafted Himalayan singing bowls, gentle chimes, and guided breath, these sessions quiet the nervous system and invite effortless rest.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.6rem' }}>
              <Link className="btn btn-bronze" href="/contact?class=Individual%20Sound%20Healing">
                Book Sound Healing
              </Link>
              {waGeneral.external ? (
                <a className="btn btn-light" href={waGeneral.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Enquire on WhatsApp
                </a>
              ) : (
                <Link className="btn btn-light" href="/#quick-enquiry">
                  Enquire about workshops
                </Link>
              )}
            </div>
          </div>

          <div className="sound-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/sound-healing.jpg"
              alt="Handcrafted hammered bronze Himalayan singing bowls on warm linen in soft light"
              width={800}
              height={640}
              loading="lazy"
            />
            <div className="sound-rings" aria-hidden="true" />
          </div>
        </div>

        <div className="sound-offerings">
          {SOUND_HEALING_OFFERINGS.map((item, idx) => {
            const optionValue = item.title === 'Sound Healing Workshops & Events' ? 'Sound Healing Workshops & Events' : item.title;
            const wa = buildWhatsAppHref(
              whatsapp,
              phone,
              `Namaste Neha, I would like to book or enquire about ${item.title}.`,
            );
            return (
              <Reveal as="article" key={item.slug} className="sound-card" index={idx}>
                <div className="sound-card-head">
                  <span className="sound-badge">{item.badge}</span>
                  <span style={{ fontSize: '0.85rem', color: '#cfc8bc' }}>{item.duration} · {item.format}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
                <ul className="sound-points">
                  {item.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={16} /><span>{pt}</span></li>
                  ))}
                </ul>
                <div className="sound-actions">
                  <Link className="btn btn-bronze btn-sm" href={`/contact?class=${encodeURIComponent(optionValue)}`}>
                    Book / Enquire
                  </Link>
                  {wa.external ? (
                    <a className="btn btn-light btn-sm" href={wa.href} target="_blank" rel="noopener noreferrer">
                      <Icon name="whatsapp" size={16} /> WhatsApp
                    </a>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
