import Link from 'next/link';
import ServiceCard from '@/components/cards/ServiceCard';
import PostCard from '@/components/cards/PostCard';
import SoundHealingSection from '@/components/home/SoundHealingSection';
import GallerySection from '@/components/home/GallerySection';
import ReviewsCarousel from '@/components/home/ReviewsCarousel';
import FaqSection from '@/components/home/FaqSection';
import QuickEnquiryForm from '@/components/forms/QuickEnquiryForm';
import CtaBand from '@/components/ui/CtaBand';
import Icon from '@/components/ui/Icon';
import JsonLd from '@/components/seo/JsonLd';
import { getFormOptions, getHome, getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { businessLd, faqLd } from '@/lib/jsonld';
import { HOME_FAQS, JOURNEY, PRINCIPLES } from '@/content/home';
import { YOGA_SERVICES } from '@/content/services';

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
  const [s, options, { posts, reviews }] = await Promise.all([getSettings(), getFormOptions(), getHome()]);
  const wa = buildWhatsAppHref(s.whatsapp, s.phone);

  return (
    <>
      <JsonLd data={[businessLd(s), faqLd(HOME_FAQS)]} />

      {/* 1. Impactful Editorial Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{s.site_name} · {s.city} &amp; Online</span>
            <h1 id="hero-title" className="hero-lines">
              <span className="line"><span>Rooted in breath,</span></span>
              <span className="line"><span><em>tuned to healing.</em></span></span>
            </h1>
            <p className="hero-sub">
              A quiet sanctuary led by <strong>{s.founder_name}</strong> — Yoga Therapist &amp; Sound Healer. Personalised yoga therapy, women&apos;s wellness, mindful breathwork, and Himalayan singing bowl sessions crafted around your nervous system.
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
              {['Yoga Therapy & Women’s Care', 'Himalayan Sound Healing', 'Studio & Live Online'].map((t) => (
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
              />
            </div>
            <div className="hero-float-card">
              <strong>{s.founder_name}</strong>
              <span>{s.founder_title} · Small-batch &amp; 1:1 care</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Neha Sehgal Preview */}
      <section className="section section-sand" aria-labelledby="about-home-title">
        <div className="container about-home">
          <div className="about-portrait">
            <div className="about-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.founder_photo || '/img/neha-sehgal.jpg'}
                alt={`${s.founder_name}, ${s.founder_title} at ${s.site_name}`}
                width={800}
                height={1000}
              />
            </div>
            <div className="about-tag">
              <strong>{s.founder_name}</strong>
              <span>{s.founder_title}</span>
            </div>
          </div>

          <div className="about-copy">
            <span className="eyebrow">Meet Your Guide</span>
            <h2 id="about-home-title">A personal, soulful space beyond performative yoga</h2>
            <p className="about-role">{s.founder_name} — {s.founder_title}</p>
            {s.founder_quote ? <blockquote className="quote">&ldquo;{s.founder_quote}&rdquo;</blockquote> : null}
            <p style={{ color: 'var(--ink-2)' }}>
              At {s.site_name}, every session begins by listening—to your posture, your breath, your energy, and the season of life you are moving through. Combining therapeutic yoga alignment, gentle pranayama, and vibrational sound healing, Neha creates unhurried spaces where healing feels natural and grounded.
            </p>
            <ul className="about-badges">
              <li>Yoga Therapy</li>
              <li>Himalayan Sound Healing</li>
              <li>Women&apos;s &amp; Prenatal Care</li>
              <li>Pranayama &amp; Kids Yoga</li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link className="btn btn-primary" href="/about">Read Neha&apos;s Story &amp; Qualifications</Link>
              <Link className="btn btn-ghost" href="/contact">Book a Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Separated Yoga Services (7 dedicated practices) */}
      <section className="section" id="yoga-services" aria-labelledby="classes-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Mindful Movement &amp; Therapy</span>
              <h2 id="classes-title">Yoga Offerings Tailored to Every Stage of Life</h2>
            </div>
            <p>Seven distinct pathways—each adapted gently for real bodies, specific health goals, and calm nervous-system restoration.</p>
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
          <div style={{ marginTop: '2.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
            <Link className="btn btn-ghost" href="/services">View Full Session Details</Link>
            <Link className="text-link" href="/contact?class=Not%20sure%20yet%2C%20help%20me%20choose">
              Not sure which suits you? Ask Neha <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Dedicated Sound Healing Section */}
      <SoundHealingSection whatsapp={s.whatsapp} phone={s.phone} />

      {/* 5. Philosophy / Approach */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container split">
          <div className="split-sticky">
            <span className="eyebrow">Our Philosophy</span>
            <h2 id="approach-title">Quiet, intentional care in every session</h2>
            <p className="lede">
              Most people abandon wellness routines because they feel unseen or pushed too fast. {s.site_name} is built around presence, patience, and deep respect for your body&apos;s signals.
            </p>
            <div style={{ marginTop: '1.2rem' }}>
              <Link className="text-link" href="/about">Explore Neha&apos;s approach <Icon name="arrow" size={17} /></Link>
            </div>
          </div>
          <ol className="principles">
            {PRINCIPLES.map((p) => (
              <li className="principle" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Gallery: Sessions, Workshops & Sound Healing Experiences */}
      <GallerySection />

      {/* 7. How Your Practice Begins */}
      <section className="section journey is-in" aria-labelledby="journey-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">How It Works</span>
              <h2 id="journey-title">From your first message to the mat</h2>
            </div>
            <p>Every enquiry is read personally—no automated funnels, no pressure.</p>
          </div>
          <ol className="journey-list">
            {JOURNEY.map((j, i) => (
              <li key={j.title} className="journey-step">
                <span className="journey-num" aria-hidden="true">{i + 1}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Client Testimonials */}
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
                  <h2 id="reviews-title">Client Experiences</h2>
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

      {/* 9. Journal */}
      {posts.length ? (
        <section className="section" aria-labelledby="journal-title">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Notes &amp; Reflections</span>
                <h2 id="journal-title">From the Yovana Journal</h2>
              </div>
              <Link className="text-link" href="/blog">All articles <Icon name="arrow" size={17} /></Link>
            </div>
            <div className="post-grid">{posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}</div>
          </div>
        </section>
      ) : null}

      {/* 10. Grouped FAQs */}
      <FaqSection faqs={HOME_FAQS} />

      {/* 11. Simple Enquiry Form & WhatsApp Contact Section */}
      <section className="section section-sand" id="quick-enquiry" aria-labelledby="enquiry-title">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Book or Enquire</span>
            <h2 id="enquiry-title">Begin a conversation with {s.founder_name.split(' ')[0]}</h2>
            <p className="lede">
              Have a question about Yoga Therapy, Sound Healing, prenatal support, or private timings? Send a quick enquiry or reach out directly on WhatsApp.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.4rem' }}>
              {wa.external ? (
                <a className="btn btn-primary" href={wa.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Message on WhatsApp
                </a>
              ) : null}
              <Link className="btn btn-ghost" href="/contact">Open Full Booking Page</Link>
            </div>

            <ul className="info-list">
              <li>
                <span className="badge"><Icon name="pin" size={19} /></span>
                <div><strong>Sanctuary &amp; Online</strong><span>{s.address ? `${s.address}, ` : ''}{s.city}, India · Live online sessions</span></div>
              </li>
              <li>
                <span className="badge"><Icon name="clock" size={19} /></span>
                <div><strong>Session Hours</strong><span>{s.hours}</span></div>
              </li>
              {s.phone ? (
                <li>
                  <span className="badge"><Icon name="phone" size={19} /></span>
                  <div><strong>Call / WhatsApp</strong><a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`}>{s.phone}</a></div>
                </li>
              ) : null}
              {s.email ? (
                <li>
                  <span className="badge"><Icon name="mail" size={19} /></span>
                  <div><strong>Email</strong><a href={`mailto:${s.email}`}>{s.email}</a></div>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <QuickEnquiryForm options={options} siteName={s.site_name} />
          </div>
        </div>
      </section>

      <CtaBand whatsapp={s.whatsapp} phone={s.phone} />
    </>
  );
}
