'use client';

import { useState } from 'react';
import FaqList from '../ui/FaqList';
import type { Faq } from '@/lib/types';

const FAQ_GROUPS = ['All', 'First-Time Sessions', 'Yoga Therapy', 'Sound Healing', 'Bookings & Schedule'] as const;

export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  const [group, setGroup] = useState<(typeof FAQ_GROUPS)[number]>('All');
  const shown = group === 'All' ? faqs : faqs.filter((f) => f.category === group);

  return (
    <section className="section" id="faqs" aria-labelledby="faq-title">
      <div className="container container-narrow">
        <div className="center">
          <span className="eyebrow">Clarity Before You Begin</span>
          <h2 id="faq-title">Questions About Sessions, Sound Healing &amp; Bookings</h2>
          <p className="lede">Everything first-time visitors commonly ask before stepping into a session with Neha.</p>
        </div>

        <div className="faq-tabs" role="tablist" aria-label="Filter FAQs by topic">
          {FAQ_GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={group === g}
              className={`filter-pill ${group === g ? 'is-active' : ''}`}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <FaqList faqs={shown} />
      </div>
    </section>
  );
}
