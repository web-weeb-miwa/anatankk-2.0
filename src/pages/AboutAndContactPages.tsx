import React, { useState } from 'react';
import { IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from '../components/ManuscriptImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript page-hero-grid">
          <div>
            <span className="eyebrow">Meet the Practice</span>
            <h1 className="page-hero-title">Acharya Vikramaditya Joshi</h1>
            <p className="lead">
              Founder &amp; Lead Numerologist at ANANTANK—dedicated to interpreting Indian Ank Shastra, Vedic Jyotish, and Vastu Shastra as instruments of clarity, timing awareness, and calm self-inquiry.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button type="button" onClick={() => onNavigate('booking')} className="btn btn--wine">
                Schedule 1-on-1 Session
              </button>
              <button type="button" onClick={() => onNavigate('courses')} className="btn btn--outline">
                View Courses
              </button>
            </div>
          </div>
          <div className="page-hero-media">
            <ManuscriptImage
              src={IMAGES.expertPortrait}
              alt="Acharya Vikramaditya Joshi — ANANTANK Lead Numerologist"
            />
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript container--narrow">
          <span className="eyebrow">Practice Philosophy</span>
          <h2 className="section-title">Predictive Clarity Over Superstition</h2>
          <p className="lead mb-6">
            Too often, seekers encounter astrology and numerology framed through anxiety or expensive rituals. ANANTANK was founded on a quieter conviction: classical Indian knowledge systems are analytical maps of temperament, timing, and spatial balance.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <div className="intro-pillar-item">
              <h3>Transparent Methodology</h3>
              <p>Every consultation walks through your Mulank, Bhagyank, Dasha cycle, or Vastu compass reading plainly—so you understand the reasoning behind every insight.</p>
            </div>
            <div className="intro-pillar-item">
              <h3>Non-Fatalistic Guidance</h3>
              <p>Numbers and planetary rhythms describe terrain and weather, never rigid destiny. Every reading centers personal agency and practical action.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    try {
      const list = JSON.parse(localStorage.getItem('anantank_contacts') || '[]');
      localStorage.setItem(
        'anantank_contacts',
        JSON.stringify([...list, { name: name.trim(), email: email.trim(), message: message.trim(), date: new Date().toISOString() }])
      );
    } catch {
      // Ignore
    }
    setName('');
    setEmail('');
    setMessage('');
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript">
          <span className="eyebrow">Connect with ANANTANK</span>
          <h1 className="page-hero-title">Contact &amp; Direct Inquiries</h1>
          <p className="lead">
            Reach out for consultation questions, corporate Vastu reviews, or cohort admissions.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript calc-grid">
          <div className="calc-form-card">
            <h2 className="text-2xl mb-4">Direct Channels</h2>
            <dl className="intent-meta-grid">
              <div className="intent-meta-row">
                <dt>WhatsApp &amp; Phone</dt>
                <dd className="tabular-nums">
                  <a href="https://wa.me/919643406325" target="_blank" rel="noopener noreferrer" className="underline">
                    +91 96434 06325
                  </a>
                </dd>
              </div>
              <div className="intent-meta-row">
                <dt>Instagram</dt>
                <dd>
                  <a href="https://www.instagram.com/anantank.numerology" target="_blank" rel="noopener noreferrer" className="underline">
                    @anantank.numerology
                  </a>
                </dd>
              </div>
              <div className="intent-meta-row">
                <dt>Website</dt>
                <dd>
                  <a href="https://anantank.com/" target="_blank" rel="noopener noreferrer" className="underline">
                    https://anantank.com/
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form className="calc-results-card" onSubmit={handleSubmit}>
            <h2 className="text-2xl mb-4">Send a Message</h2>
            <div className="form-field">
              <label htmlFor="cName" className="form-label">Your Name</label>
              <input id="cName" type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-field">
              <label htmlFor="cEmail" className="form-label">Email Address</label>
              <input id="cEmail" type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-field">
              <label htmlFor="cMsg" className="form-label">Message</label>
              <textarea id="cMsg" rows={4} className="form-textarea" value={message} onChange={(e) => setMessage(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn--wine w-full">Send Inquiry</button>
            {sent && (
              <p className="demo-banner mt-4">
                Your message has been recorded. For urgent scheduling, please message +91 96434 06325 on WhatsApp.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
};
