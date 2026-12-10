import React from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from './ManuscriptImage';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="site-footer">
      <div className="container-manuscript">
        <div className="footer-grid">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="brand-link text-left"
            >
              <ManuscriptImage
                src={IMAGES.logo}
                alt="ANANTANK"
                className="brand-logo"
                style={{ filter: 'brightness(1.1)' }}
              />
              <span className="brand-wordmark" style={{ color: 'var(--gold-200)' }}>
                ANANTANK
              </span>
            </button>
            <p className="footer-brand-desc">
              ANANTANK Numerology — Indian Ank Shastra, Vedic Jyotish, and Vastu Shastra interpreted with editorial clarity and predictive insight.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Disciplines</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('numerology')}>
                  Indian Numerology
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('astrology')}>
                  Vedic Astrology
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('vastu')}>
                  Vastu Shastra
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Practice &amp; Learning</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('booking')}>
                  Book Consultation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('courses')}>
                  Courses &amp; Library
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('community')}>
                  Community &amp; Q&amp;A
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')}>
                  About the Practice
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-contact-item">
              <strong>WhatsApp &amp; Phone</strong>
              <a href="tel:+919643406325" className="tabular-nums">
                +91 96434 06325
              </a>
            </div>
            <div className="footer-contact-item">
              <strong>Website</strong>
              <a href="https://anantank.com/" target="_blank" rel="noopener noreferrer">
                https://anantank.com/
              </a>
            </div>
            <div className="footer-contact-item">
              <strong>Instagram</strong>
              <a
                href="https://www.instagram.com/anantank.numerology"
                target="_blank"
                rel="noopener noreferrer"
              >
                @anantank.numerology
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ANANTANK Numerology. All rights reserved.</span>
          <span>Indian Ank Shastra · Vedic Jyotish · Vastu Shastra</span>
        </div>
      </div>
    </footer>
  );
};
