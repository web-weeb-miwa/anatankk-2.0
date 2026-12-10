import React, { useEffect, useState } from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from './ManuscriptImage';

interface SiteHeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, options?: { service?: 'numerology' | 'astrology' | 'vastu'; courseSlug?: string }) => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'numerology', label: 'Numerology' },
  { route: 'astrology', label: 'Astrology' },
  { route: 'vastu', label: 'Vastu' },
  { route: 'courses', label: 'Courses' },
  { route: 'community', label: 'Community' },
  { route: 'about', label: 'About Us' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ activeRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setDrawerOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container-manuscript header-inner">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="brand-link"
            aria-label="ANANTANK Home"
          >
            <ManuscriptImage src={IMAGES.logo} alt="ANANTANK Logo" className="brand-logo" />
            <span className="brand-wordmark">ANANTANK</span>
          </button>

          <nav className="main-nav" aria-label="Primary Navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeRoute === item.route ||
                  (item.route === 'courses' && activeRoute === 'course-details');
                return (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="btn btn--wine btn--sm header-cta-desktop"
            >
              Book Consultation
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="mobile-drawer-top">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="brand-link"
            >
              <ManuscriptImage src={IMAGES.logo} alt="ANANTANK" className="brand-logo" />
              <span className="brand-wordmark">ANANTANK</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <ul className="mobile-nav-list">
            {[...NAV_ITEMS, { route: 'booking' as PageRoute, label: 'Consultations' }, { route: 'contact' as PageRoute, label: 'Contact' }].map(
              (item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`mobile-nav-link ${activeRoute === item.route ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="btn btn--wine w-full"
          >
            Book Consultation
          </button>
          <p className="mt-3 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            WhatsApp: +91 96434 06325
          </p>
        </div>
      </div>
    </>
  );
};
