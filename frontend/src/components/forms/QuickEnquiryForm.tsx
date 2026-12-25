'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import Icon from '../ui/Icon';
import type { FormOptions } from '@/lib/types';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,79}$/u;

function normalisePhone(v: string) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.length === 14 && d.startsWith('0091')) d = d.slice(4);
  else if (d.length === 13 && d.startsWith('910')) d = d.slice(3);
  else if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : '';
}

export default function QuickEnquiryForm({
  options,
  preselect = '',
  siteName,
}: {
  options: FormOptions;
  preselect?: string;
  siteName: string;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(preselect || options.interests[0] || 'Yoga Therapy');
  const [mode, setMode] = useState(options.modes[0] || 'In the studio');
  const [preferredTime, setPreferredTime] = useState(options.times[4] || options.times[0] || 'Flexible');
  const [level, setLevel] = useState(options.levels[0] || 'Brand new to yoga');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ name: string; email: string; emailConfigured: boolean } | null>(null);
  const [ready, setReady] = useState(false); // inert until hydrated, so an early submit cannot fall back to a native GET
  useEffect(() => setReady(true), []);

  const validateAll = () => {
    const e: Record<string, string> = {};
    if (!NAME_RE.test(name.trim().replace(/\s+/g, ' '))) e.name = 'Please enter your name (at least 2 letters).';
    if (!normalisePhone(phone)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!EMAIL_RE.test(email.trim().toLowerCase())) e.email = 'Enter a valid email address.';
    if (!interest) e.interest = 'Please choose a session.';
    if (!consent) e.consent = 'Please tick consent so Neha can contact you.';
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    setAlert('');
    const e = validateAll();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setBusy(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.replace(/\s+/g, ' ').trim(),
          phone,
          email: email.trim().toLowerCase(),
          interest,
          level,
          mode,
          preferred_time: preferredTime,
          message: message.trim(),
          consent,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setDone({
          name: name.trim().split(' ')[0],
          email: email.trim().toLowerCase(),
          emailConfigured: Boolean(data.emailConfigured),
        });
      } else if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setAlert(data.message || 'Please check the highlighted fields.');
      } else {
        setAlert(data.message || 'We could not send your enquiry right now. Please try again.');
      }
    } catch {
      setAlert('Could not reach the server. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="enquiry-card step-success" aria-live="polite">
        <div className="checkmark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" style={{ strokeDashoffset: 0 }} />
          </svg>
        </div>
        <h3 className="step-title" style={{ float: 'none' }}>Thank you, {done.name}.</h3>
        <p style={{ color: 'var(--ink-2)', maxWidth: '34rem' }}>
          {done.emailConfigured
            ? `We have received your enquiry and sent a confirmation to ${done.email}. Neha will reach out personally within one working day.`
            : 'Your enquiry has been saved. Neha will reach out personally on your phone or WhatsApp within one working day.'}
        </p>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setDone(null);
            setMessage('');
            setErrors({});
            setAlert('');
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-card" noValidate inert={!ready} onSubmit={submit} aria-label="Session enquiry form">
      <div className="field-row">
        <div className="field">
          <label className="label" htmlFor="qe-name">Full name</label>
          <input
            className="input"
            id="qe-name"
            type="text"
            maxLength={80}
            placeholder="Your name"
            value={name}
            aria-invalid={errors.name ? true : undefined}
            onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: '' })); }}
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label className="label" htmlFor="qe-phone">Phone / WhatsApp</label>
          <input
            className="input"
            id="qe-phone"
            type="tel"
            inputMode="tel"
            maxLength={18}
            placeholder="98765 43210"
            value={phone}
            aria-invalid={errors.phone ? true : undefined}
            onChange={(e) => { setPhone(e.target.value); if (errors.phone) setErrors((p) => ({ ...p, phone: '' })); }}
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label className="label" htmlFor="qe-email">Email address</label>
          <input
            className="input"
            id="qe-email"
            type="email"
            maxLength={120}
            placeholder="you@example.com"
            value={email}
            aria-invalid={errors.email ? true : undefined}
            onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })); }}
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>
        <div className="field">
          <label className="label" htmlFor="qe-interest">Session or offering</label>
          <select
            className="select"
            id="qe-interest"
            value={interest}
            aria-invalid={errors.interest ? true : undefined}
            onChange={(e) => { setInterest(e.target.value); if (errors.interest) setErrors((p) => ({ ...p, interest: '' })); }}
          >
            {options.interests.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.interest ? <p className="field-error">{errors.interest}</p> : null}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label className="label" htmlFor="qe-mode">Preferred format</label>
          <select className="select" id="qe-mode" value={mode} aria-invalid={errors.mode ? true : undefined} onChange={(e) => { setMode(e.target.value); if (errors.mode) setErrors((p) => ({ ...p, mode: '' })); }}>
            {options.modes.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          {errors.mode ? <p className="field-error">{errors.mode}</p> : null}
        </div>
        <div className="field">
          <label className="label" htmlFor="qe-time">Preferred time</label>
          <select className="select" id="qe-time" value={preferredTime} aria-invalid={errors.preferred_time ? true : undefined} onChange={(e) => { setPreferredTime(e.target.value); if (errors.preferred_time) setErrors((p) => ({ ...p, preferred_time: '' })); }}>
            {options.times.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.preferred_time ? <p className="field-error">{errors.preferred_time}</p> : null}
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="qe-level">Your experience</label>
        <select className="select" id="qe-level" value={level} aria-invalid={errors.level ? true : undefined} onChange={(e) => { setLevel(e.target.value); if (errors.level) setErrors((p) => ({ ...p, level: '' })); }}>
          {options.levels.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        {errors.level ? <p className="field-error">{errors.level}</p> : null}
      </div>

      <div className="field">
        <label className="label" htmlFor="qe-msg">How can Neha support you? <span className="hint">(optional)</span></label>
        <textarea
          className="textarea"
          id="qe-msg"
          rows={3}
          maxLength={600}
          placeholder="Share any health goals, injuries, pregnancy trimester, or questions about sound healing..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <label className="consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => { setConsent(e.target.checked); if (errors.consent) setErrors((p) => ({ ...p, consent: '' })); }}
        />
        <span>I agree that {siteName} may contact me regarding my enquiry, per the <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</Link>.</span>
      </label>
      {errors.consent ? <p className="field-error">{errors.consent}</p> : null}

      <div className="hp" aria-hidden="true">
        <label>Leave blank <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      </div>

      {alert ? <div className="form-alert" role="alert">{alert}</div> : null}

      <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center' }}>
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? (<><span className="spinner" aria-hidden="true" /> Sending...</>) : (<>Send Enquiry <Icon name="arrow" size={18} /></>)}
        </button>
        <span className="hint">Personal response within 1 working day.</span>
      </div>
    </form>
  );
}
