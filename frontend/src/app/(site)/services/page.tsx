import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import CtaBand from '@/components/ui/CtaBand';
import ServiceCard from '@/components/cards/ServiceCard';
import JsonLd from '@/components/seo/JsonLd';
import { getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { servicesLd } from '@/lib/jsonld';
import { SERVICES, SOUND_SERVICES, YOGA_SERVICES } from '@/content/services';

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: `Yoga Therapy, Women’s Yoga & Sound Healing in ${s.city}`,
    description: `Explore Yoga Therapy, Yoga for Women, Kids Yoga, Prenatal & Postnatal Yoga, Corporate Wellness, Meditation, Breathwork, and Himalayan Sound Healing with ${s.founder_name}.`,
    path: '/services',
    keywords: 'yoga therapy, yoga for women, kids yoga, prenatal postnatal yoga, corporate wellness, breathwork, meditation, sound healing, sound bath',
  });
}

export default async function ServicesPage() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={servicesLd(s, SERVICES)} />
      <PageHero
        eyebrow="Our sessions"
        title="Yoga &amp; sound, shaped around you"
        lede={`Explore personalised yoga therapy, breathwork, women’s wellness, and Himalayan sound healing with ${s.founder_name} in ${s.city} and online.`}
      />

      <section className="section-tight" id="yoga-services" aria-labelledby="yoga-list-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Move &amp; Breathe</span>
              <h2 id="yoga-list-title">Movement, support &amp; stillness</h2>
            </div>
            <p>Open a card to see who each practice is for, what it includes, and how to enquire.</p>
          </div>
          <div className="services-grid">
            {YOGA_SERVICES.map((svc, i) => (
              <ServiceCard
                key={svc.slug}
                s={svc}
                index={i}
                whatsapp={s.whatsapp}
                phone={s.phone}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sage" id="sound-healing" aria-labelledby="sound-list-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Listen &amp; Restore</span>
              <h2 id="sound-list-title">Sound to settle, rest &amp; reconnect</h2>
            </div>
            <p>Choose a private session, a group sound bath, or a guided meditation with singing bowls.</p>
          </div>
          <div className="services-grid">
            {SOUND_SERVICES.map((svc, i) => (
              <ServiceCard
                key={svc.slug}
                s={svc}
                index={i}
                whatsapp={s.whatsapp}
                phone={s.phone}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container container-narrow">
          <div className="callout">
            <span className="eyebrow">Personal Guidance</span>
            <h2>Not sure which session to choose?</h2>
            <p>
              Whether you are managing chronic stiffness, looking for safe prenatal movement, or curious about trying your first sound bath, share a few words with Neha and she will recommend the gentlest starting point.
            </p>
            <p style={{ marginTop: '0.85rem' }}>
              <Link className="btn btn-primary" href="/contact?class=Not%20sure%20yet%2C%20help%20me%20choose">Help me choose a session</Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand whatsapp={s.whatsapp} phone={s.phone} />
    </>
  );
}
