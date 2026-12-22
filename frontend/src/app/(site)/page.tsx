import Link from 'next/link';
import ServiceCard from '@/components/cards/ServiceCard';
import PostCard from '@/components/cards/PostCard';
import GalleryPreview from '@/components/home/GalleryPreview';
import ReviewsCarousel from '@/components/home/ReviewsCarousel';
import JourneySection from '@/components/home/JourneySection';
import PracticeFinder from '@/components/home/PracticeFinder';
import FaqSection from '@/components/home/FaqSection';
import CtaBand from '@/components/ui/CtaBand';
import Icon from '@/components/ui/Icon';
import BreathOrb from '@/components/home/BreathOrb';
import JsonLd from '@/components/seo/JsonLd';
import { getHome, getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { businessLd, faqLd } from '@/lib/jsonld';
import { HOME_FAQS, JOURNEY } from '@/content/home';
import { SOUND_SERVICES, YOGA_SERVICES } from '@/content/services';
import { getFounderPhoto } from '@/lib/founder-photo';

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: `${s.site_name} — ${s.founder_name}, Yoga Therapist & Sound Healer in ${s.city}`,
    titleIsFull: true,
    description: `Therapeutic yoga, women's wellness, prenatal & postnatal care, breathwork, meditation, and Himalayan sound healing with ${s.founder_name} in ${s.city} and live online.`,
    path: '/',
  });
}

export default async function HomePage() {
  const [s, { posts, reviews, gallery }] = await Promise.all([getSettings(), getHome()]);
  const wa = buildWhatsAppHref(s.whatsapp, s.phone);
  const founderPhoto = getFounderPhoto(s.founder_photo, s.founder_name, s.founder_title, s.site_name);
  const homeServices = [...YOGA_SERVICES.filter((svc) => svc.featured), ...SOUND_SERVICES.slice(0, 2)];

  return (
    <>
      <JsonLd data={[businessLd(s), faqLd(HOME_FAQS)]} />

      {/* 1. Impactful Editorial Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Yoga therapy &amp; sound healing · {s.city} &amp; online</span>
            <h1 id="hero-title" className="hero-lines">
              <span className="line"><span>Move gently,</span></span>
              <span className="line"><span><em>rest deeply.</em></span></span>
            </h1>
            <p className="hero-sub">
              Personalised yoga therapy, breathwork, and Himalayan sound healing with <strong>{s.founder_name}</strong>—in {s.city} and live online.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact">Book a Session</Link>
              <Link className="btn btn-ghost" href="#yoga-services">Explore Sessions</Link>
              {wa.external ? (
                <a className="btn btn-whatsapp" href={wa.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              ) : null}
            </div>
            <ul className="hero-pillars">
              {['Personalised yoga therapy', 'Women’s wellness', 'In-studio & live online'].map((t) => (
                <li key={t}><Icon name="check" size={17} />{t}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-arch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/hero-sanctuary.jpg"
                alt="Sunlit Yovana Yog sanctuary with woven cotton mat, organic bolsters, and hammered bronze Himalayan singing bowls"
                width={1200}
                height={896}
                fetchPriority="high"
              />
            </div>
            <div className="hero-breath-cue">
              <BreathOrb />
            </div>
            <div className="hero-float-card">
              <strong>{s.founder_name}</strong>
              <span>{s.founder_title} · Small-batch &amp; 1:1 care</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="yoga-services" aria-labelledby="classes-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Move, Breathe &amp; Restore</span>
              <h2 id="classes-title">Find a practice that feels right for you</h2>
            </div>
            <p>From therapeutic yoga to Himalayan sound, each session is shaped around your needs and pace.</p>
          </div>
          <div className="services-grid">
            {homeServices.map((svc, i) => (
              <ServiceCard
                key={svc.slug}
                s={svc}
                index={i}
                whatsapp={s.whatsapp}
                phone={s.phone}
              />
            ))}
          </div>
          <div style={{ marginTop: '2.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
            <Link className="btn btn-ghost" href="/services">Explore all yoga &amp; sound sessions</Link>
            <Link className="text-link" href="/contact?class=Not%20sure%20yet%2C%20help%20me%20choose">
              Not sure which suits you? Ask Neha <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <JourneySection steps={JOURNEY} />
      <PracticeFinder />

      <section className="section section-sand" aria-labelledby="about-home-title">
        <div className="container about-home">
          <div className="about-portrait">
            <div className="about-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={founderPhoto.src}
                alt={founderPhoto.alt}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-tag">
              <strong>{s.founder_name}</strong>
              <span>{s.founder_title}</span>
            </div>
          </div>

          <div className="about-copy">
            <span className="eyebrow">Meet Your Guide</span>
            <h2 id="about-home-title">A practice that begins by listening</h2>
            <p className="about-role">{s.founder_name} — {s.founder_title}</p>
            {s.founder_quote ? <blockquote className="quote">&ldquo;{s.founder_quote}&rdquo;</blockquote> : null}
            <p style={{ color: 'var(--ink-2)' }}>
              Every session begins with a conversation about what you need and how you feel. {s.founder_name} brings together therapeutic movement, gentle breathwork, and sound in a calm, supportive setting.
            </p>
            <ul className="about-badges">
              <li>Yoga Therapy</li>
              <li>Himalayan Sound Healing</li>
              <li>Women&apos;s &amp; Prenatal Care</li>
              <li>Pranayama &amp; Kids Yoga</li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link className="btn btn-primary" href="/about">Meet {s.founder_name.split(' ')[0]}</Link>
              <Link className="btn btn-ghost" href="/contact">Ask a question</Link>
            </div>
          </div>
        </div>
      </section>

      <GalleryPreview items={gallery} />

      <section className="section section-sand" aria-labelledby="reviews-title">
        <div className="container">
          {reviews.length ? (
            <>
              <ReviewsCarousel reviews={reviews} />
              <p style={{ marginTop: '0.6rem' }}>
                <Link className="text-link" href="/reviews">Read all experiences or share yours <Icon name="arrow" size={17} /></Link>
              </p>
            </>
          ) : (
            <>
              <div className="section-head">
                <div>
                  <span className="eyebrow">Reflections</span>
                  <h2 id="reviews-title">Experiences from our students</h2>
                </div>
              </div>
              <div className="empty-panel">
                <h3>Share your session experience</h3>
                <p>Attended a yoga therapy class or sound bath with Neha? We would love to hear how it felt.</p>
                <Link className="btn btn-ghost" href="/reviews#write">Write a reflection</Link>
              </div>
            </>
          )}
        </div>
      </section>

      {posts.length ? (
        <section className="section" aria-labelledby="journal-title">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Notes &amp; Reflections</span>
                <h2 id="journal-title">Yoga, breath &amp; everyday wellbeing</h2>
              </div>
              <Link className="text-link" href="/blog">All articles <Icon name="arrow" size={17} /></Link>
            </div>
            <div className="post-grid">{posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}</div>
          </div>
        </section>
      ) : null}

      <FaqSection faqs={HOME_FAQS} />

      <CtaBand
        title="Start with a conversation."
        text="Share what you need, and we’ll help you find a practice that feels right."
        whatsapp={s.whatsapp}
        phone={s.phone}
      />
    </>
  );
}
