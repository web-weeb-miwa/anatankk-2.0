import React, { useState } from 'react';
import { RASHI_LIST } from '../data/anantankData';

export const RashiHoroscopeStrip: React.FC = () => {
  const [activeRashiId, setActiveRashiId] = useState(RASHI_LIST[0].id);
  const current = RASHI_LIST.find((r) => r.id === activeRashiId) || RASHI_LIST[0];

  const renderGlyph = (idx: number) => {
    const angle = (idx * 30) % 360;
    return (
      <svg className="rashi-svg" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <polygon
          points="20,7 31,26 9,26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          transform={`rotate(${angle} 20 20)`}
        />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
      </svg>
    );
  };

  return (
    <div>
      <div className="rashi-strip" role="tablist" aria-label="Select your Rashi">
        {RASHI_LIST.map((rashi, idx) => {
          const isActive = rashi.id === activeRashiId;
          return (
            <button
              key={rashi.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveRashiId(rashi.id)}
              className={`rashi-pill ${isActive ? 'is-active' : ''}`}
            >
              {renderGlyph(idx)}
              <span className="rashi-name">{rashi.sanskrit}</span>
              <span className="rashi-en">{rashi.english}</span>
            </button>
          );
        })}
      </div>

      <div className="horoscope-panel" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
          <div>
            <span className="eyebrow">Daily Jyotish Transit Note</span>
            <h3 className="text-2xl">
              {current.sanskrit} ({current.english})
            </h3>
          </div>
          <div className="text-xs font-semibold tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
            <span>Ruler: {current.ruler}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Element: {current.element}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Number: {current.luckyNumber}</span>
          </div>
        </div>

        <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
          {current.overview}
        </p>

        <div className="horoscope-aspects">
          <div className="aspect-box">
            <h4>Career &amp; Purpose</h4>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {current.career}
            </p>
          </div>
          <div className="aspect-box">
            <h4>Relationships &amp; Harmony</h4>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {current.relationships}
            </p>
          </div>
          <div className="aspect-box">
            <h4>Vitality &amp; Rhythm</h4>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {current.vitality}
            </p>
          </div>
          <div className="aspect-box">
            <h4>Mindful Guidance · Color: {current.luckyColor}</h4>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {current.guidance}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
