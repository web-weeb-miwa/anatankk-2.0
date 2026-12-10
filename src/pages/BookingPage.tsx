import React, { useEffect, useState } from 'react';
import { PageRoute } from '../data/anantankData';

export interface SavedBooking {
  referenceId: string;
  service: string;
  date: string;
  slot: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  birthTime?: string;
  birthPlace?: string;
  question: string;
  createdAt: string;
}

interface BookingPageProps {
  preselectedService?: 'numerology' | 'astrology' | 'vastu';
  onNavigate: (route: PageRoute) => void;
}

const SERVICES = [
  {
    id: 'numerology',
    title: 'Indian Numerology (Ank Shastra)',
    duration: '45 min · 1-on-1 Online',
    desc: 'Mulank, Bhagyank, Ank Yantra 3×3 chart, name vibration, and 12-month Personal Year timing.',
  },
  {
    id: 'astrology',
    title: 'Vedic Astrology (Janam Kundali)',
    duration: '60 min · 1-on-1 Online',
    desc: 'Full Lagna chart reading, Vimshottari Dasha analysis, and relationship or career timing.',
  },
  {
    id: 'vastu',
    title: 'Vastu Shastra Floor Plan Review',
    duration: '50 min · Plan & Compass Review',
    desc: 'Non-structural directional alignment for residences, studios, and commercial offices.',
  },
];

const TIME_SLOTS = ['10:30 AM IST', '12:00 PM IST', '03:00 PM IST', '05:00 PM IST', '07:00 PM IST'];

export const BookingPage: React.FC<BookingPageProps> = ({ preselectedService }) => {
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedService || 'numerology');
  const [date, setDate] = useState('2026-12-18');
  const [slot, setSlot] = useState('12:00 PM IST');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [question, setQuestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);
  const [recentBookings, setRecentBookings] = useState<SavedBooking[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('anantank_bookings') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setSelectedServiceId(preselectedService);
    }
  }, [preselectedService]);

  const serviceObj = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !dob) {
      setErrorMsg('Please complete your name, email, WhatsApp/phone number, and date of birth.');
      return;
    }
    setErrorMsg('');
    const record: SavedBooking = {
      referenceId: `AN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      service: serviceObj.title,
      date,
      slot,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      dob,
      birthTime: birthTime.trim(),
      birthPlace: birthPlace.trim(),
      question: question.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [record, ...recentBookings];
    setRecentBookings(next);
    try {
      localStorage.setItem('anantank_bookings', JSON.stringify(next));
    } catch {
      // Ignore storage quota
    }
    setConfirmedBooking(record);
    setStep(4);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript">
          <span className="eyebrow">Private 1-on-1 Consultations</span>
          <h1 className="page-hero-title">Schedule a Session</h1>
          <p className="lead">
            Select your discipline, preferred date and IST slot, and share your birth details so we can prepare your manuscript ahead of our conversation.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript container--narrow">
          <div className="booking-stepper" role="tablist" aria-label="Booking steps">
            {[
              { n: 1, label: '01. Discipline' },
              { n: 2, label: '02. Date & Time' },
              { n: 3, label: '03. Birth Details' },
              { n: 4, label: '04. Confirmation' },
            ].map((s) => (
              <div
                key={s.n}
                className={`step-pill ${step === s.n ? 'is-active' : ''} ${
                  step > s.n ? 'is-done' : ''
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="calc-results-card">
              <h2 className="text-2xl mb-4">Choose Your Consultation Discipline</h2>
              <div className="grid gap-4 mb-6">
                {SERVICES.map((srv) => {
                  const selected = srv.id === selectedServiceId;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedServiceId(srv.id)}
                      className="p-5 rounded-md border text-left transition-colors"
                      style={{
                        borderColor: selected ? 'var(--wine-base)' : 'var(--border-gold)',
                        backgroundColor: selected ? 'var(--gold-50)' : 'var(--surface-white)',
                      }}
                    >
                      <div className="flex flex-wrap justify-between gap-2 mb-1">
                        <strong className="text-lg" style={{ color: 'var(--wine-700)' }}>
                          {srv.title}
                        </strong>
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold-700)' }}>
                          {srv.duration}
                        </span>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {srv.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setStep(2)} className="btn btn--wine">
                Continue to Date &amp; Time
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="calc-results-card">
              <h2 className="text-2xl mb-4">Select Preferred Date &amp; IST Slot</h2>
              <div className="form-field">
                <label htmlFor="bookDate" className="form-label">
                  Preferred Date
                </label>
                <input
                  id="bookDate"
                  type="date"
                  className="form-input tabular-nums max-w-xs"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <span className="form-label">Available Time Slots (IST)</span>
                <div className="slot-grid">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      className={`slot-btn tabular-nums ${slot === t ? 'is-selected' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setStep(1)} className="btn btn--outline">
                  Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn btn--wine">
                  Continue to Birth Details
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form className="calc-results-card" onSubmit={handleConfirm}>
              <h2 className="text-2xl mb-4">Your Birth &amp; Contact Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="form-field">
                  <label htmlFor="bName" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="bName"
                    type="text"
                    className="form-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bEmail" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="bEmail"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bPhone" className="form-label">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="bPhone"
                    type="tel"
                    className="form-input tabular-nums"
                    placeholder="+91 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bDob" className="form-label">
                    Date of Birth
                  </label>
                  <input
                    id="bDob"
                    type="date"
                    className="form-input tabular-nums"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bTime" className="form-label">
                    Birth Time (Optional for Numerology)
                  </label>
                  <input
                    id="bTime"
                    type="text"
                    className="form-input"
                    placeholder="e.g., 07:45 AM"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bPlace" className="form-label">
                    Birthplace (City, Country)
                  </label>
                  <input
                    id="bPlace"
                    type="text"
                    className="form-input"
                    placeholder="e.g., Jaipur, India"
                    value={birthPlace}
                    onChange={(e) => setBirthPlace(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="bQuestion" className="form-label">
                  Primary Focus or Questions
                </label>
                <textarea
                  id="bQuestion"
                  rows={3}
                  className="form-textarea"
                  placeholder="Share context on career, relationship, naming, or Vastu floor plan..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>

              {errorMsg && (
                <p className="text-sm font-semibold mb-4" style={{ color: 'var(--wine-base)' }}>
                  {errorMsg}
                </p>
              )}

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn btn--outline">
                  Back
                </button>
                <button type="submit" className="btn btn--wine">
                  Confirm Consultation Request
                </button>
              </div>
            </form>
          )}

          {step === 4 && confirmedBooking && (
            <div className="calc-results-card">
              <span className="eyebrow">Request Recorded</span>
              <h2 className="text-2xl mb-3">
                Consultation Request {confirmedBooking.referenceId}
              </h2>
              <p className="text-base mb-6" style={{ color: 'var(--ink-secondary)' }}>
                Thank you, {confirmedBooking.fullName}. Your consultation details are saved below. Final confirmation and meeting details are sent via WhatsApp (+91 96434 06325) or email.
              </p>

              <dl className="intent-meta-grid mb-6">
                <div className="intent-meta-row">
                  <dt>Discipline</dt>
                  <dd>{confirmedBooking.service}</dd>
                </div>
                <div className="intent-meta-row">
                  <dt>Requested Schedule</dt>
                  <dd className="tabular-nums">
                    {confirmedBooking.date} · {confirmedBooking.slot}
                  </dd>
                </div>
                <div className="intent-meta-row">
                  <dt>Birth Date</dt>
                  <dd className="tabular-nums">{confirmedBooking.dob}</dd>
                </div>
              </dl>

              <div className="flex gap-3 flex-wrap">
                <a
                  href={`https://wa.me/919643406325?text=${encodeURIComponent(
                    `Namaste ANANTANK, I submitted consultation request ${confirmedBooking.referenceId} for ${confirmedBooking.service} on ${confirmedBooking.date} at ${confirmedBooking.slot}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wine"
                >
                  Share Reference on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedBooking(null);
                    setStep(1);
                  }}
                  className="btn btn--outline"
                >
                  Book Another Session
                </button>
              </div>
            </div>
          )}

          {recentBookings.length > 0 && (
            <div className="mt-12 pt-8 border-t" style={{ borderColor: 'var(--border-gold)' }}>
              <h3 className="text-xl mb-4">Your Saved Consultation Requests</h3>
              <div className="grid gap-3">
                {recentBookings.slice(0, 3).map((b) => (
                  <div
                    key={b.referenceId}
                    className="p-4 rounded-md border flex flex-wrap justify-between gap-3 items-center"
                    style={{ borderColor: 'var(--border-gold)', backgroundColor: 'var(--gold-50)' }}
                  >
                    <div>
                      <strong className="text-sm" style={{ color: 'var(--wine-700)' }}>
                        {b.referenceId} · {b.service}
                      </strong>
                      <div className="text-xs tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                        {b.fullName} · {b.date} at {b.slot}
                      </div>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold-700)' }}>
                      Pending Confirmation
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
