import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import Icon from '@/components/ui/Icon';
import ContactForms from '@/components/forms/ContactForms';
import { getFormOptions, getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: `Book a Session or Enquire | ${s.site_name}`,
    description: `Book Yoga Therapy, Sound Healing, Women’s Yoga, Prenatal Yoga, or Corporate Wellness with ${s.founder_name} in ${s.city} and online.`,
    path: '/contact',
  });
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ class?: string }> }) {
  const [s, options, sp] = await Promise.all([getSettings(), getFormOptions(), searchParams]);
  const wanted = typeof sp.class === 'string' ? sp.class : '';
  const preselect = options.interests.find((o) => o.toLowerCase() === wanted.toLowerCase()) || '';
  const wa = buildWhatsAppHref(
    s.whatsapp,
    s.phone,
    preselect
      ? `Namaste ${s.founder_name.split(' ')[0]}, I would like to enquire about ${preselect} at ${s.site_name}.`
      : `Namaste ${s.founder_name.split(' ')[0]}, I would like to book a session at ${s.site_name}.`,
  );

  return (
    <>
      <PageHero
        title="Book a session or send an enquiry"
        lede="Share what you are looking for—whether Yoga Therapy, a Sound Bath, or a 1:1 consultation—and Neha will get back to you personally."
      />
      <section className="section-tight" id="enquiry">
        <div className="container contact-grid">
          <aside aria-label="Studio details">
            <span className="eyebrow">Direct Connection</span>
            <h2>What happens next</h2>
            <ol className="next-steps">
              <li>You receive an immediate confirmation once you submit.</li>
              <li>Neha or a studio coordinator reaches out within one working day.</li>
              <li>Together you choose the timing, format, and pace that fit your week.</li>
            </ol>

            {wa.external ? (
              <div style={{ marginTop: '1.5rem' }}>
                <a className="btn btn-whatsapp btn-block" href={wa.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Chat Directly on WhatsApp
                </a>
              </div>
            ) : null}

            <ul className="info-list">
              {s.phone ? (
                <li>
                  <span className="badge"><Icon name="phone" size={19} /></span>
                  <div><strong>Call or WhatsApp</strong><a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`}>{s.phone}</a></div>
                </li>
              ) : null}
              {s.email ? (
                <li>
                  <span className="badge"><Icon name="mail" size={19} /></span>
                  <div><strong>Email</strong><a href={`mailto:${s.email}`}>{s.email}</a></div>
                </li>
              ) : null}
              <li>
                <span className="badge"><Icon name="pin" size={19} /></span>
                <div><strong>Sanctuary</strong><span>{s.address ? `${s.address}, ` : ''}{s.city}, India · Live Online</span></div>
              </li>
              <li>
                <span className="badge"><Icon name="clock" size={19} /></span>
                <div><strong>Hours</strong><span>{s.hours}</span></div>
              </li>
            </ul>
            <p className="hint">Your details are kept private and used only to arrange your session. <Link href="/privacy-policy">Privacy policy</Link>.</p>
          </aside>
          <div>
            <ContactForms options={options} preselect={preselect} siteName={s.site_name} />
          </div>
        </div>
      </section>
    </>
  );
}
