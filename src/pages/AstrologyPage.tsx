import React, { useState } from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from '../components/ManuscriptImage';
import { RashiHoroscopeStrip } from '../components/RashiHoroscopeStrip';

interface AstrologyPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { service?: 'numerology' | 'astrology' | 'vastu' }
  ) => void;
}

const BHAVA_DATA = [
  { house: 1, name: 'Tanu Bhava (Lagna)', focus: 'Self, vitality, physical constitution, and overall life orientation.' },
  { house: 2, name: 'Dhana Bhava', focus: 'Accumulated resources, speech, values, and early family foundation.' },
  { house: 3, name: 'Sahaja Bhava', focus: 'Courage, communication, siblings, writing, and self-directed effort.' },
  { house: 4, name: 'Sukha Bhava', focus: 'Home, emotional steadiness, mother, roots, and domestic peace.' },
  { house: 5, name: 'Putra Bhava', focus: 'Creative intelligence, discernment, education, and children.' },
  { house: 6, name: 'Ripu Bhava', focus: 'Daily service, routines, resilience, and resolving obstacles.' },
  { house: 7, name: 'Yuvati Bhava', focus: 'Marriage, committed partnerships, and one-to-one agreements.' },
  { house: 8, name: 'Randhra Bhava', focus: 'Deep transformation, research, longevity, and shared assets.' },
  { house: 9, name: 'Dharma Bhava', focus: 'Higher wisdom, teachers, ethics, long journeys, and grace.' },
  { house: 10, name: 'Karma Bhava', focus: 'Vocation, public standing, leadership, and enduring contribution.' },
  { house: 11, name: 'Labha Bhava', focus: 'Aspirations, networks, gains, and long-term fulfillment.' },
  { house: 12, name: 'Vyaya Bhava', focus: 'Rest, solitude, foreign lands, liberation, and quiet reflection.' },
];

export const AstrologyPage: React.FC<AstrologyPageProps> = ({ onNavigate }) => {
  const [selectedHouse, setSelectedHouse] = useState(1);
  const currentBhava = BHAVA_DATA.find((b) => b.house === selectedHouse) || BHAVA_DATA[0];

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript page-hero-grid">
          <div>
            <span className="eyebrow">Vedic Jyotish</span>
            <h1 className="page-hero-title">Janam Kundali &amp; Dasha Timing</h1>
            <p className="lead">
              Classical North Indian Vedic Astrology studies your natal planetary geometry alongside Vimshottari Dasha timelines—offering perspective on life chapters rather than fatalism.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('booking', { service: 'astrology' })}
                className="btn btn--wine"
              >
                Book Kundali Reading
              </button>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="btn btn--outline"
              >
                Explore Jyotish Course
              </button>
            </div>
          </div>
          <div className="page-hero-media">
            <ManuscriptImage
              src={IMAGES.serviceAstrology}
              alt="Traditional North Indian diamond Janam Kundali birth chart in antique gold"
            />
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">12 Rashis · Transit Guidance</span>
            <h2 className="section-title">Daily Rashi Reflection</h2>
            <p className="lead">
              Select your Moon Sign (Chandra Rashi) or Ascendant (Lagna) to view today’s focused guidance across work, relationships, and vitality.
            </p>
          </div>
          <RashiHoroscopeStrip />
        </div>
      </section>

      <section className="section section--cream">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">North Indian Kundali Explorer</span>
            <h2 className="section-title">The Twelve Bhavas (Houses)</h2>
            <p className="lead">
              Click any house number in the diamond chart or list below to study how a Janam Kundali maps human experience.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="bg-white p-6 rounded-[var(--radius-lg)] border border-[var(--border-gold)] shadow-[var(--shadow-soft)] flex flex-col items-center">
              <svg viewBox="0 0 320 320" className="w-full max-w-[340px]" aria-label="North Indian Diamond Kundali">
                <rect x="10" y="10" width="300" height="300" fill="#FCF8F0" stroke="#C59326" strokeWidth="1.5" />
                <line x1="10" y1="10" x2="310" y2="310" stroke="#C59326" strokeWidth="1.2" />
                <line x1="310" y1="10" x2="10" y2="310" stroke="#C59326" strokeWidth="1.2" />
                <polygon points="160,10 310,160 160,310 10,160" fill="none" stroke="#631D35" strokeWidth="1.4" />
                {[
                  { h: 1, x: 160, y: 86 },
                  { h: 2, x: 86, y: 46 },
                  { h: 3, x: 46, y: 86 },
                  { h: 4, x: 86, y: 160 },
                  { h: 5, x: 46, y: 234 },
                  { h: 6, x: 86, y: 274 },
                  { h: 7, x: 160, y: 234 },
                  { h: 8, x: 234, y: 274 },
                  { h: 9, x: 274, y: 234 },
                  { h: 10, x: 234, y: 160 },
                  { h: 11, x: 274, y: 86 },
                  { h: 12, x: 234, y: 46 },
                ].map((pt) => {
                  const active = selectedHouse === pt.h;
                  return (
                    <g
                      key={pt.h}
                      onClick={() => setSelectedHouse(pt.h)}
                      style={{ cursor: 'pointer' }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select House ${pt.h}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedHouse(pt.h);
                        }
                      }}
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={active ? 18 : 15}
                        fill={active ? '#631D35' : '#FFFFFF'}
                        stroke="#C59326"
                        strokeWidth={active ? 2 : 1}
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="700"
                        fill={active ? '#FCF8F0' : '#4A1426'}
                      >
                        {pt.h}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="bg-white p-7 rounded-[var(--radius-lg)] border border-[var(--border-gold)] shadow-[var(--shadow-soft)]">
              <span className="eyebrow">Bhava {currentBhava.house}</span>
              <h3 className="text-2xl mb-3">{currentBhava.name}</h3>
              <p className="text-base mb-6" style={{ color: 'var(--ink-secondary)' }}>
                {currentBhava.focus}
              </p>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-6">
                {BHAVA_DATA.map((b) => (
                  <button
                    key={b.house}
                    type="button"
                    onClick={() => setSelectedHouse(b.house)}
                    className={`filter-btn tabular-nums text-center px-2 ${
                      selectedHouse === b.house ? 'is-active' : ''
                    }`}
                  >
                    H{b.house}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('booking', { service: 'astrology' })}
                className="btn btn--wine"
              >
                Request Full Kundali Synthesis
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
