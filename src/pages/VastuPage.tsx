import React, { useState } from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from '../components/ManuscriptImage';

interface VastuPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { service?: 'numerology' | 'astrology' | 'vastu' }
  ) => void;
}

interface MandalaZone {
  id: string;
  direction: string;
  deity: string;
  element: string;
  idealUse: string;
  guidance: string;
}

const VASTU_ZONES: MandalaZone[] = [
  { id: 'nw', direction: 'North-West (Vayavya)', deity: 'Vayu', element: 'Air', idealUse: 'Guest quarters, movement, finished goods storage', guidance: 'Keep air circulation fresh; avoid heavy stagnant storage.' },
  { id: 'n', direction: 'North (Uttara)', deity: 'Kubera', element: 'Water', idealUse: 'Study, financial desk, living room, open windows', guidance: 'Maximize daylight and clear entryways to invite clarity and flow.' },
  { id: 'ne', direction: 'North-East (Ishanya)', deity: 'Ishana', element: 'Water / Light', idealUse: 'Meditation corner, reading desk, quiet entryway', guidance: 'Preserve lightness, morning sunlight, and minimal clutter.' },
  { id: 'w', direction: 'West (Paschima)', deity: 'Varuna', element: 'Space / Water', idealUse: 'Dining space, study, children’s room', guidance: 'Balanced earth and muted tones foster steadiness.' },
  { id: 'c', direction: 'Center (Brahmasthan)', deity: 'Brahma', element: 'Ether', idealUse: 'Open circulation, courtyard, unobstructed hub', guidance: 'Avoid heavy pillars or bulky furniture in the exact floor plan center.' },
  { id: 'e', direction: 'East (Purva)', deity: 'Indra / Surya', element: 'Air / Light', idealUse: 'Morning living area, creative studio, entrance', guidance: 'Welcome dawn light; ideal for east-facing study desks.' },
  { id: 'sw', direction: 'South-West (Nairutya)', deity: 'Nirrti', element: 'Earth', idealUse: 'Primary bedroom, executive desk, archival storage', guidance: 'Anchor stability with heavier furnishings and warm grounded textures.' },
  { id: 's', direction: 'South (Dakshina)', deity: 'Yama', element: 'Earth / Fire', idealUse: 'Master suite, quiet focused work', guidance: 'Keep southern openings measured and balanced.' },
  { id: 'se', direction: 'South-East (Agneya)', deity: 'Agni', element: 'Fire', idealUse: 'Kitchen, electrical hub, warm creative energy', guidance: 'Keep culinary zones clean, well-ventilated, and warmly lit.' },
];

export const VastuPage: React.FC<VastuPageProps> = ({ onNavigate }) => {
  const [activeZoneId, setActiveZoneId] = useState('ne');
  const activeZone = VASTU_ZONES.find((z) => z.id === activeZoneId) || VASTU_ZONES[2];

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript page-hero-grid">
          <div>
            <span className="eyebrow">Spatial Harmony · Vastu Shastra</span>
            <h1 className="page-hero-title">Vastu Purusha Mandala for Modern Living</h1>
            <p className="lead">
              Practical, non-structural Vastu alignment for apartments, homes, and workspaces—harmonizing natural light, room function, and directional geometry without demolition.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('booking', { service: 'vastu' })}
                className="btn btn--wine"
              >
                Book Vastu Review
              </button>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="btn btn--outline"
              >
                View Vastu Workshop
              </button>
            </div>
          </div>
          <div className="page-hero-media">
            <ManuscriptImage
              src={IMAGES.serviceVastu}
              alt="Architectural ink and gold drawing of Indian courtyard floor plan with Vastu Purusha Mandala"
            />
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Interactive 9-Zone Grid</span>
            <h2 className="section-title">Explore the Vastu Mandala</h2>
            <p className="lead">
              Select any cardinal or intercardinal zone in the 3×3 Mandala to inspect its ruling element, ideal spatial use, and non-structural guidance.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="grid grid-cols-3 gap-3 bg-[var(--gold-50)] p-5 rounded-[var(--radius-lg)] border border-[var(--border-gold)]">
              {VASTU_ZONES.map((zone) => {
                const active = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className="p-4 rounded-md border text-center transition-colors min-h-[96px] flex flex-col items-center justify-center gap-1"
                    style={{
                      backgroundColor: active ? 'var(--wine-base)' : 'var(--surface-white)',
                      borderColor: active ? 'var(--wine-base)' : 'var(--border-gold)',
                      color: active ? 'var(--ink-on-wine)' : 'var(--wine-700)',
                    }}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {zone.id.toUpperCase()}
                    </span>
                    <span className="text-sm font-semibold">{zone.deity}</span>
                    <span className="text-[11px] opacity-80">{zone.element}</span>
                  </button>
                );
              })}
            </div>

            <div className="intent-panel block">
              <span className="eyebrow">{activeZone.element} Zone</span>
              <h3 className="text-2xl mb-4">{activeZone.direction}</h3>
              <dl className="intent-meta-grid">
                <div className="intent-meta-row">
                  <dt>Presiding Principle</dt>
                  <dd>{activeZone.deity}</dd>
                </div>
                <div className="intent-meta-row">
                  <dt>Ideal Spatial Placement</dt>
                  <dd>{activeZone.idealUse}</dd>
                </div>
                <div className="intent-meta-row">
                  <dt>Non-Structural Guidance</dt>
                  <dd>{activeZone.guidance}</dd>
                </div>
              </dl>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('booking', { service: 'vastu' })}
                  className="btn btn--wine"
                >
                  Request Floor Plan Evaluation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
