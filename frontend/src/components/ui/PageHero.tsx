import type { ReactNode } from 'react';
import BreathOrb from '@/components/home/BreathOrb';

export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          {children}
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
        </div>
        <div className="page-hero-breath" aria-label="Guided breathing pause">
          <BreathOrb />
        </div>
      </div>
    </section>
  );
}
