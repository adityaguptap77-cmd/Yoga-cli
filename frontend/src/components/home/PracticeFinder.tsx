'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const options = [
  { key: 'body', label: 'My body needs ease', result: 'Yoga Therapy', detail: 'Gentle, personalised movement for pain, tension, recovery, or everyday stiffness.', href: '/services' },
  { key: 'mind', label: 'My mind needs quiet', result: 'Breathwork & Meditation', detail: 'Slow breathing, grounding, and stillness to help you come back to yourself.', href: '/services' },
  { key: 'rest', label: 'I need deep rest', result: 'Sound Healing', detail: 'Lie back, listen, and let Himalayan bowls create space for a softer nervous system.', href: '/services#sound-healing' },
  { key: 'women', label: 'I need support through change', result: 'Women’s Wellness', detail: 'A caring practice shaped around cycles, pregnancy, postpartum, and the season you’re in.', href: '/services' },
] as const;

export default function PracticeFinder() {
  const [selected, setSelected] = useState<(typeof options)[number]['key']>(options[0].key);
  const choice = useMemo(() => options.find((o) => o.key === selected) ?? options[0], [selected]);

  return (
    <section className="section practice-finder" aria-labelledby="practice-finder-title">
      <div className="container practice-finder-grid">
        <div>
          <span className="eyebrow">A softer starting point</span>
          <h2 id="practice-finder-title">What would feel good today?</h2>
          <p className="lede">There is no perfect place to begin. Choose what feels closest, and we’ll take it from there.</p>
        </div>
        <div className="practice-panel">
          <div className="practice-options" role="group" aria-label="Choose what you need">
            {options.map((option) => (
              <button key={option.key} type="button" className={selected === option.key ? 'is-selected' : ''} onClick={() => setSelected(option.key)}>{option.label}</button>
            ))}
          </div>
          <div className="practice-result" aria-live="polite">
            <span className="eyebrow">A gentle suggestion</span>
            <h3>{choice.result}</h3>
            <p>{choice.detail}</p>
            <Link className="btn btn-primary btn-sm" href={choice.href}>Explore this practice</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
