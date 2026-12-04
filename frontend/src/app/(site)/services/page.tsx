import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import CtaBand from '@/components/ui/CtaBand';
import ServiceCard from '@/components/cards/ServiceCard';
import SoundHealingSection from '@/components/home/SoundHealingSection';
import JsonLd from '@/components/seo/JsonLd';
import { getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { servicesLd } from '@/lib/jsonld';
import { SERVICES, YOGA_SERVICES } from '@/content/services';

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
        title="Sessions shaped around your body & stillness"
        lede="Explore seven specialised yoga practices and four vibrational sound healing experiences—taught in intimate studio batches, private 1:1 sessions, and live online."
      />

      <section className="section-tight" id="yoga-services" aria-labelledby="yoga-list-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Yoga Offerings</span>
              <h2 id="yoga-list-title">Therapeutic &amp; Mindful Yoga</h2>
            </div>
            <p>Each service is distinct—crafted for your life stage, posture, breath capacity, and pace.</p>
          </div>
          <div className="services-grid">
            {YOGA_SERVICES.map((svc, i) => (
              <ServiceCard
                key={svc.slug}
                s={svc}
                detailed
                index={i}
                whatsapp={s.whatsapp}
                phone={s.phone}
              />
            ))}
          </div>
        </div>
      </section>

      <SoundHealingSection whatsapp={s.whatsapp} phone={s.phone} />

      <section className="section-tight">
        <div className="container container-narrow">
          <div className="callout">
            <span className="eyebrow">Personal Guidance</span>
            <h2>Unsure where to begin?</h2>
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
