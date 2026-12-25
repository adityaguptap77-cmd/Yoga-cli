'use client';

import { useState } from 'react';
import QuickEnquiryForm from './QuickEnquiryForm';
import BookingStepper from './BookingStepper';
import type { FormOptions } from '@/lib/types';

export default function ContactForms({
  options,
  preselect,
  siteName,
}: {
  options: FormOptions;
  preselect: string;
  siteName: string;
}) {
  const [mode, setMode] = useState<'quick' | 'guided'>('quick');

  return (
    <div>
      <div className="enquiry-tabs" role="tablist" aria-label="Booking form view">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'quick'}
          className={`enquiry-tab ${mode === 'quick' ? 'is-active' : ''}`}
          onClick={() => setMode('quick')}
        >
          Simple Enquiry Form
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'guided'}
          className={`enquiry-tab ${mode === 'guided' ? 'is-active' : ''}`}
          onClick={() => setMode('guided')}
        >
          Step-by-Step Guided
        </button>
      </div>

      {mode === 'quick' ? (
        <QuickEnquiryForm key={`quick-${preselect}`} options={options} preselect={preselect} siteName={siteName} />
      ) : (
        <BookingStepper key={`guided-${preselect}`} options={options} preselect={preselect} siteName={siteName} />
      )}
    </div>
  );
}
