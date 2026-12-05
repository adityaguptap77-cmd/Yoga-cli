import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="container not-found-layout">
        <div className="not-found-copy">
          <span className="eyebrow">A quiet pause</span>
          <p className="not-found-code" aria-hidden="true">404</p>
          <h1 id="not-found-title">This path has returned to the forest.</h1>
          <p className="lede">The page may have moved or the link may be out of date. Let’s find a gentler way forward.</p>
          <div className="not-found-actions">
            <Link className="btn btn-primary" href="/">Return home</Link>
            <Link className="btn btn-ghost" href="/services">Explore sessions</Link>
            <Link className="text-link" href="/contact">Get in touch</Link>
          </div>
        </div>
        <div className="not-found-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero-sanctuary.jpg" alt="" />
          <span>Take a breath. Begin again.</span>
        </div>
      </div>
    </section>
  );
}
