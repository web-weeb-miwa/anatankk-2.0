import React, { useState } from 'react';
import { calculateNumerologyChart, PLANETARY_MAP } from '../utils/numerology';

interface NumerologyCalculatorProps {
  showExtendedGrid?: boolean;
  onBookService?: (service: 'numerology') => void;
}

const LO_SHU_LAYOUT = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export const NumerologyCalculator: React.FC<NumerologyCalculatorProps> = ({
  showExtendedGrid = false,
  onBookService,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [dobInput, setDobInput] = useState('1994-08-15');
  const [submittedName, setSubmittedName] = useState('');
  const [submittedDob, setSubmittedDob] = useState('1994-08-15');
  const [popKey, setPopKey] = useState(0);

  const chart = calculateNumerologyChart(submittedDob, submittedName, 2026);
  const mData = chart ? PLANETARY_MAP[chart.mulank] : PLANETARY_MAP[6];
  const bData = chart ? PLANETARY_MAP[chart.bhagyank] : PLANETARY_MAP[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dobInput) return;
    setSubmittedDob(dobInput);
    setSubmittedName(nameInput.trim());
    setPopKey((k) => k + 1);
  };

  return (
    <div className="calc-grid">
      <form className="calc-form-card" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="calcName" className="form-label">
            Your Name {showExtendedGrid ? '(For Chaldean Vibration)' : '(Optional)'}
          </label>
          <input
            type="text"
            id="calcName"
            className="form-input"
            placeholder="e.g., Aarav Sharma"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="calcDob" className="form-label">
            Date of Birth
          </label>
          <input
            type="date"
            id="calcDob"
            className="form-input tabular-nums"
            value={dobInput}
            onChange={(e) => setDobInput(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn--wine w-full">
          Calculate My Numbers
        </button>
        <p className="mt-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          Uses English numerals with traditional Indian planetary associations (Surya, Chandra, Guru, Rahu, Budh, Shukra, Ketu, Shani, Mangal).
        </p>

        {showExtendedGrid && chart && (
          <div className="mt-6 pt-5 border-t" style={{ borderColor: 'var(--border-gold)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="form-label">Ank Yantra (3×3 Chart)</span>
              <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--gold-700)' }}>
                2026 Personal Year: {chart.personalYear} ({PLANETARY_MAP[chart.personalYear].sanskritName})
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {LO_SHU_LAYOUT.flat().map((num) => {
                const count = chart.gridCounts[num] || 0;
                const active = count > 0;
                return (
                  <div
                    key={num}
                    className="p-3 rounded-md text-center border transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--gold-50)' : '#FAFAFA',
                      borderColor: active ? 'var(--gold-base)' : 'rgba(197, 147, 38, 0.16)',
                    }}
                  >
                    <div
                      className="text-xl font-bold tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: active ? 'var(--wine-700)' : 'var(--ink-muted)',
                      }}
                    >
                      {active ? String(num).repeat(Math.min(count, 4)) : '—'}
                    </div>
                    <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      {num} · {PLANETARY_MAP[num].sanskritName}
                    </div>
                  </div>
                );
              })}
            </div>
            {chart.nameCompound !== null && chart.nameSingle !== null && (
              <div
                className="mt-4 p-3 rounded-md border text-xs"
                style={{
                  backgroundColor: 'var(--gold-50)',
                  borderColor: 'var(--border-gold)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <strong style={{ color: 'var(--wine-700)' }}>Chaldean Name Total:</strong>{' '}
                <span className="tabular-nums font-bold">
                  {chart.nameCompound} → {chart.nameSingle}
                </span>{' '}
                ({PLANETARY_MAP[chart.nameSingle].planet})
              </div>
            )}
          </div>
        )}
      </form>

      <div className="calc-results-card" aria-live="polite">
        {chart && (
          <>
            <h3 className="text-[1.35rem] mb-5">
              {submittedName ? `${submittedName}, your` : 'Your'} Mulank {chart.mulank} ({mData.planet}) &amp; Bhagyank {chart.bhagyank} ({bData.planet})
            </h3>
            <div key={popKey} className="calc-numbers-row">
              <div className="number-medallion is-pop">
                <span className="form-label">Mulank (Birth Number)</span>
                <div className="number-digit">{chart.mulank}</div>
                <span className="planet-badge">{mData.planet}</span>
              </div>
              <div className="number-medallion is-pop">
                <span className="form-label">Bhagyank (Destiny Number)</span>
                <div className="number-digit">{chart.bhagyank}</div>
                <span className="planet-badge">{bData.planet}</span>
              </div>
            </div>

            <p className="text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
              {mData.personality} Combined with Bhagyank {chart.bhagyank}, your broader path emphasizes:{' '}
              {bData.personality.toLowerCase()}
            </p>

            <div className="calc-traits-grid">
              <div>
                <strong className="form-label">Natural Strengths</strong>
                <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {mData.strengths}
                </p>
              </div>
              <div>
                <strong className="form-label">Potential Challenges</strong>
                <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {mData.challenges}
                </p>
              </div>
              <div>
                <strong className="form-label">General Guidance</strong>
                <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {mData.guidance}
                </p>
              </div>
              <div>
                <strong className="form-label">Recommended Consultation</strong>
                <p className="text-sm font-semibold mt-1" style={{ color: 'var(--wine-700)' }}>
                  {bData.consultation}
                </p>
              </div>
            </div>

            {onBookService && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onBookService('numerology')}
                  className="btn btn--outline btn--sm"
                >
                  Book Full Mulank &amp; Bhagyank Reading
                </button>
              </div>
            )}

            <div className="calc-disclaimer">
              Note: Interpretations reflect traditional Indian numerology beliefs for self-reflection and are not scientifically established predictions.
            </div>
          </>
        )}
      </div>
    </div>
  );
};
