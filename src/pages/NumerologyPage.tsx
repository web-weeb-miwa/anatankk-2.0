import React, { useState } from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { PLANETARY_MAP } from '../utils/numerology';
import { ManuscriptImage } from '../components/ManuscriptImage';
import { NumerologyCalculator } from '../components/NumerologyCalculator';

interface NumerologyPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { service?: 'numerology' | 'astrology' | 'vastu' }
  ) => void;
}

export const NumerologyPage: React.FC<NumerologyPageProps> = ({ onNavigate }) => {
  const [selectedPlanetNum, setSelectedPlanetNum] = useState(1);
  const selectedPlanet = PLANETARY_MAP[selectedPlanetNum];

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript page-hero-grid">
          <div>
            <span className="eyebrow">Primary Discipline · Ank Shastra</span>
            <h1 className="page-hero-title">Indian Numerology &amp; Ank Yantra</h1>
            <p className="lead">
              Ank Shastra decodes the classical relationship between birth numbers (Mulank), destiny paths (Bhagyank), Chaldean name vibrations, and the nine Navagraha rulers.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('booking', { service: 'numerology' })}
                className="btn btn--wine"
              >
                Book Numerology Consultation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="btn btn--outline"
              >
                Study Ank Shastra
              </button>
            </div>
          </div>
          <div className="page-hero-media">
            <ManuscriptImage
              src={IMAGES.serviceNumerology}
              alt="Engraved golden Indian numerals and 3x3 Ank Yantra grid"
            />
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Complete Chart Engine</span>
            <h2 className="section-title">Mulank, Bhagyank &amp; 3×3 Ank Yantra</h2>
            <p className="lead">
              Enter your name and birth date below to inspect your core planetary numbers, 2026 Personal Year, Chaldean name resonance, and Lo Shu / Ank Yantra grid.
            </p>
          </div>
          <NumerologyCalculator
            showExtendedGrid
            onBookService={(s) => onNavigate('booking', { service: s })}
          />
        </div>
      </section>

      <section className="section section--cream">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Navagraha Reference</span>
            <h2 className="section-title">The Nine Planetary Numbers</h2>
            <p className="lead">
              Select a number from 1 to 9 to examine its ruling Graha, core strengths, and compatible numbers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Planetary numbers 1 through 9">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const active = num === selectedPlanetNum;
              return (
                <button
                  key={num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPlanetNum(num)}
                  className={`filter-btn tabular-nums ${active ? 'is-active' : ''}`}
                >
                  {num} · {PLANETARY_MAP[num].sanskritName}
                </button>
              );
            })}
          </div>

          <div className="intent-panel">
            <div>
              <span className="eyebrow">Number {selectedPlanet.number} · {selectedPlanet.element}</span>
              <h3 className="text-3xl mb-3">{selectedPlanet.planet}</h3>
              <p className="lead text-base mb-5">{selectedPlanet.personality}</p>
              <button
                type="button"
                onClick={() => onNavigate('booking', { service: 'numerology' })}
                className="btn btn--wine"
              >
                Schedule {selectedPlanet.sanskritName} Reading
              </button>
            </div>
            <dl className="intent-meta-grid">
              <div className="intent-meta-row">
                <dt>Core Strengths</dt>
                <dd>{selectedPlanet.strengths}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Growth Edges</dt>
                <dd>{selectedPlanet.challenges}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Practical Guidance</dt>
                <dd>{selectedPlanet.guidance}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Harmonious Numbers</dt>
                <dd className="tabular-nums">{selectedPlanet.compatibleWith.join(' · ')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};
