import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES, IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from './ManuscriptImage';

interface HeroSliderProps {
  onNavigate: (route: PageRoute, options?: { scrollTo?: string }) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const touchStartX = useRef(0);
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const goTo = useCallback((index: number) => {
    setCurrent((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [current, isPaused, reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: relX, y: relY });
  };

  const renderMotif = (motif: 'grid' | 'orbit' | 'mandala') => {
    if (motif === 'grid') {
      return (
        <svg
          className="hero-layer-mid"
          viewBox="0 0 200 200"
          aria-hidden="true"
          style={{
            transform: `translate3d(${parallax.x * 22}px, ${parallax.y * 16}px, 0)`,
          }}
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="#C59326"
            strokeWidth="0.6"
            strokeDasharray="3 4"
          />
          <rect x="44" y="44" width="112" height="112" fill="none" stroke="#C59326" strokeWidth="0.6" />
          <line x1="44" y1="81" x2="156" y2="81" stroke="#C59326" strokeWidth="0.5" />
          <line x1="44" y1="119" x2="156" y2="119" stroke="#C59326" strokeWidth="0.5" />
          <line x1="81" y1="44" x2="81" y2="156" stroke="#C59326" strokeWidth="0.5" />
          <line x1="119" y1="44" x2="119" y2="156" stroke="#C59326" strokeWidth="0.5" />
        </svg>
      );
    }
    if (motif === 'orbit') {
      return (
        <svg
          className="hero-layer-mid"
          viewBox="0 0 200 200"
          aria-hidden="true"
          style={{
            transform: `translate3d(${parallax.x * 22}px, ${parallax.y * 16}px, 0)`,
          }}
        >
          <circle cx="100" cy="100" r="82" fill="none" stroke="#C59326" strokeWidth="0.6" />
          <ellipse
            cx="100"
            cy="100"
            rx="82"
            ry="34"
            transform="rotate(-24 100 100)"
            fill="none"
            stroke="#C59326"
            strokeWidth="0.6"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="82"
            ry="34"
            transform="rotate(24 100 100)"
            fill="none"
            stroke="#C59326"
            strokeWidth="0.6"
          />
          <circle cx="100" cy="100" r="10" fill="none" stroke="#C59326" strokeWidth="0.8" />
        </svg>
      );
    }
    return (
      <svg
        className="hero-layer-mid"
        viewBox="0 0 200 200"
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * 22}px, ${parallax.y * 16}px, 0)`,
        }}
      >
        <polygon points="100,18 182,100 100,182 18,100" fill="none" stroke="#C59326" strokeWidth="0.6" />
        <rect x="42" y="42" width="116" height="116" fill="none" stroke="#C59326" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="24" fill="none" stroke="#C59326" strokeWidth="0.7" />
      </svg>
    );
  };

  return (
    <section
      className={`hero-slider ${isPaused ? 'is-paused' : ''}`}
      aria-label="Featured Cosmic Disciplines"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setParallax({ x: 0, y: 0 });
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0].screenX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].screenX - touchStartX.current;
        if (Math.abs(diff) > 45) {
          goTo(diff < 0 ? current + 1 : current - 1);
        }
      }}
    >
      <div className="hero-slides-track">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <article
              key={slide.id}
              className={`hero-slide ${isActive ? 'is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <div
                className="hero-layer-bg"
                style={
                  isActive
                    ? {
                        transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0) scale(1.02)`,
                      }
                    : undefined
                }
              >
                <ManuscriptImage src={slide.image} alt={slide.imageAlt} />
              </div>

              <div className="hero-layer-clouds" aria-hidden="true">
                <ManuscriptImage src={IMAGES.heroClouds} alt="" />
              </div>

              <div className="hero-layer-scrim" />

              {renderMotif(slide.motif)}

              <div className="container-manuscript">
                <div className="hero-content">
                  <div className="hero-clip hero-clip--d1">
                    <span className="eyebrow">{slide.eyebrow}</span>
                  </div>
                  <div className="hero-clip hero-clip--d2">
                    {idx === 0 ? (
                      <h1 className="hero-headline">{slide.headline}</h1>
                    ) : (
                      <h2 className="hero-headline">{slide.headline}</h2>
                    )}
                  </div>
                  <div className="hero-clip hero-clip--d3">
                    <p className="hero-subtitle">{slide.subtitle}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(slide.ctaRoute, { scrollTo: slide.ctaScrollTarget })
                      }
                      className="btn btn--wine"
                    >
                      {slide.ctaLabel}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="hero-controls">
        <div className="container-manuscript hero-controls-inner">
          <div className="hero-indicators" role="tablist" aria-label="Slide selection">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`hero-indicator-btn ${active ? 'is-active' : ''}`}
                >
                  <span className="hero-indicator-label">{slide.indicator}</span>
                  <span className="hero-progress-track">
                    <span key={`${slide.id}-${current}`} className="hero-progress-fill" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={() => goTo(current - 1)}
              aria-label="Previous Slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15 18l-6-6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={() => goTo(current + 1)}
              aria-label="Next Slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M9 18l6-6-6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
