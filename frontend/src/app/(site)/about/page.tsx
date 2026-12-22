import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import CtaBand from '@/components/ui/CtaBand';
import Icon from '@/components/ui/Icon';
import { getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { NEHA_APPROACH, NEHA_JOURNEY, NEHA_QUALIFICATIONS, PRINCIPLES } from '@/content/home';
import { getFounderPhoto } from '@/lib/founder-photo';

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: `About ${s.founder_name} — ${s.founder_title}`,
    description: `Meet ${s.founder_name}, Yoga Therapist and Sound Healer behind ${s.site_name} in ${s.city}. Explore her journey, therapeutic approach, and qualifications.`,
    path: '/about',
  });
}

export default async function AboutPage() {
  const s = await getSettings();
  const wa = buildWhatsAppHref(s.whatsapp, s.phone, `Namaste ${s.founder_name.split(' ')[0]}, I would love to connect about a session at ${s.site_name}.`);
  const founderPhoto = getFounderPhoto(s.founder_photo, s.founder_name, s.founder_title, s.site_name);

  return (
    <>
      <PageHero
        eyebrow="About Yovana Yog"
        title={`Meet ${s.founder_name}`}
        lede="Yoga therapy and sound healing, guided with care and shaped around your needs."
      />

      <section className="section-tight" aria-labelledby="founder-title">
        <div className="container founder">
          <div className="founder-photo">
            <div className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={founderPhoto.src}
                alt={founderPhoto.alt}
                width={800}
                height={1000}
              />
            </div>
          </div>

          <div className="founder-body">
            <span className="eyebrow">Founder &amp; Guide</span>
            <h2 id="founder-title">A practice shaped by listening</h2>
            <p className="founder-role">{s.founder_title} · {s.site_name}</p>
            {s.founder_quote ? <blockquote className="quote">&ldquo;{s.founder_quote}&rdquo;</blockquote> : null}
            {s.founder_bio.split(/\n{2,}/).filter(Boolean).map((para, i) => (
              <p key={i} style={{ color: 'var(--ink-2)' }}>{para}</p>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" href="/contact">Book a Session with {s.founder_name.split(' ')[0]}</Link>
              {wa.external ? (
                <a className="btn btn-whatsapp" href={wa.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Message on WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand" aria-labelledby="journey-story-title">
        <div className="container split">
          <div className="split-sticky">
            <span className="eyebrow">Her Journey</span>
            <h2 id="journey-story-title">From personal stillness to holding space for others</h2>
            <p className="lede">How years of therapeutic study and vibrational sound practice shaped {s.site_name}.</p>
          </div>
          <div>
            {NEHA_JOURNEY.map((para, i) => (
              <p key={i} style={{ color: 'var(--ink-2)', fontSize: '1.05rem', marginBottom: '1.25rem' }}>{para}</p>
            ))}
            <div className="callout" style={{ marginTop: '1.8rem' }}>
              <h3 style={{ margin: 0 }}>Her Approach</h3>
              <ul className="principles" style={{ marginTop: '0.6rem' }}>
                {NEHA_APPROACH.map((item) => (
                  <li className="principle" key={item.title} style={{ paddingBlock: '1rem' }}>
                    <h4 style={{ marginBottom: '0.25rem' }}>{item.title}</h4>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="qual-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Credentials &amp; Training</span>
              <h2 id="qual-title">Training, qualifications &amp; areas of focus</h2>
            </div>
            <p>Rooted in dedicated study across classical yoga therapy, sound resonance, and life-stage wellness.</p>
          </div>
          <div className="qual-grid">
            {NEHA_QUALIFICATIONS.map((q) => (
              <div className="qual-card" key={q.title}>
                <span>{q.tag}</span>
                <h3>{q.title}</h3>
                <p>{q.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sand" aria-labelledby="values-title">
        <div className="container split">
          <div className="split-sticky">
            <span className="eyebrow">Our Commitments</span>
            <h2 id="values-title">Care, clarity, and a pace that feels right</h2>
            <p className="lede">Four quiet promises we keep for every person who walks into a session.</p>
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

      <CtaBand whatsapp={s.whatsapp} phone={s.phone} />
    </>
  );
}
