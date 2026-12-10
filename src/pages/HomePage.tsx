import React, { useState } from 'react';
import {
  FAQS,
  IMAGES,
  INTENT_ITEMS,
  IntentKey,
  PageRoute,
  QAThread,
  TESTIMONIALS,
} from '../data/anantankData';
import { HeroSlider } from '../components/HeroSlider';
import { ManuscriptImage } from '../components/ManuscriptImage';
import { NumerologyCalculator } from '../components/NumerologyCalculator';

interface HomePageProps {
  threads: QAThread[];
  onOpenQuestionModal: () => void;
  onNavigate: (
    route: PageRoute,
    options?: {
      service?: 'numerology' | 'astrology' | 'vastu';
      courseSlug?: string;
      scrollTo?: string;
    }
  ) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  threads,
  onOpenQuestionModal,
  onNavigate,
}) => {
  const [activeIntentKey, setActiveIntentKey] = useState<IntentKey>('love');
  const [qaFilter, setQaFilter] = useState<'all' | 'numerology' | 'astrology' | 'vastu'>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const activeIntent =
    INTENT_ITEMS.find((item) => item.key === activeIntentKey) || INTENT_ITEMS[0];

  const visibleThreads = threads
    .filter((t) => qaFilter === 'all' || t.topic === qaFilter)
    .slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('anantank_newsletter') || '[]');
      localStorage.setItem(
        'anantank_newsletter',
        JSON.stringify([...existing, { email: newsletterEmail.trim(), date: new Date().toISOString() }])
      );
    } catch {
      // Ignore storage error
    }
    setNewsletterEmail('');
    setNewsletterSaved(true);
  };

  return (
    <>
      {/* 01. CINEMATIC HERO SLIDER */}
      <HeroSlider onNavigate={onNavigate} />

      {/* 02. BRAND INTRODUCTION & WHAT WE DO */}
      <section className="section section--white">
        <div className="container-manuscript intro-split">
          <div>
            <span className="eyebrow">The Cosmic Manuscript</span>
            <h2 className="section-title">
              Ancient Indian Wisdom, Interpreted for Contemporary Clarity.
            </h2>
            <p className="lead">
              ANANTANK is a dedicated practice in Indian Numerology (Ank Shastra), Vedic Astrology (Jyotish), and Vastu Shastra. Rather than selling superstition or quick fixes, our work focuses on predictive insight, timing awareness, and grounded personal guidance.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="btn btn--outline"
              >
                Meet the Practice
              </button>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="btn btn--wine"
              >
                Request a Consultation
              </button>
            </div>
          </div>

          <div className="intro-pillars">
            <div className="intro-pillar-item">
              <h3>Predictive &amp; Guidance-Oriented</h3>
              <p>
                Every reading emphasizes understanding patterns, cycles, and informed decision-making rather than fear-based remedies.
              </p>
            </div>
            <div className="intro-pillar-item">
              <h3>Primary Focus on Ank Shastra</h3>
              <p>
                Deep synthesis of Mulank, Bhagyank, Lo Shu / Ank Yantra grids, and planetary rulerships for individuals and enterprises.
              </p>
            </div>
            <div className="intro-pillar-item">
              <h3>Education &amp; Open Inquiry</h3>
              <p>
                Structured courses and curated community dialogue for learners seeking authentic Indian frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. PERSONALIZED EXPERIENCE — WHAT BRINGS YOU HERE? */}
      <section className="section section--cream" id="personalized">
        <div className="container-manuscript">
          <div className="section-header section-header--center">
            <span className="eyebrow">Personalized Guidance</span>
            <h2 className="section-title">What Brings You Here?</h2>
            <p className="lead mx-auto">
              Every journey begins with a question. Let’s discover what matters most to you.
            </p>
          </div>

          <div className="intent-grid" role="group" aria-label="Choose your focus area">
            {INTENT_ITEMS.map((item) => {
              const active = item.key === activeIntentKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveIntentKey(item.key)}
                  aria-pressed={active}
                  className={`intent-card ${active ? 'is-active' : ''}`}
                >
                  <div className="intent-thumb">
                    <ManuscriptImage src={item.thumb} alt={item.thumbAlt} loading="lazy" />
                  </div>
                  <span className="intent-card-title">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="intent-panel" aria-live="polite">
            <div>
              <span className="eyebrow">Tailored Recommendation</span>
              <h3 className="text-[1.85rem] mb-3">{activeIntent.title}</h3>
              <p className="lead text-base">{activeIntent.summary}</p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('booking', { service: activeIntent.servicePreselect })
                  }
                  className="btn btn--wine"
                >
                  {activeIntent.ctaText}
                </button>
              </div>
            </div>

            <dl className="intent-meta-grid">
              <div className="intent-meta-row">
                <dt>Recommended Consultation</dt>
                <dd>{activeIntent.consultation}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Relevant Service</dt>
                <dd>{activeIntent.service}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Suggested Reading</dt>
                <dd>{activeIntent.reading}</dd>
              </div>
              <div className="intent-meta-row">
                <dt>Related Community Question</dt>
                <dd>{activeIntent.question}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 04. CORE SERVICES (THREE DISTINCT COMPOSITIONS) */}
      <section className="section section--white" id="services">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Core Disciplines</span>
            <h2 className="section-title">Three Pillars of Inquiry</h2>
            <p className="lead">
              Each discipline carries its own classical methodology—led by Indian Numerology as our primary lens, complemented by Jyotish and Vastu.
            </p>
          </div>

          {/* Primary Featured Service: Numerology */}
          <article className="service-featured">
            <div>
              <span className="eyebrow">Primary Discipline · Ank Shastra</span>
              <h3 className="text-[clamp(1.85rem,3vw,2.45rem)] mb-3">
                Indian Numerology
              </h3>
              <p className="lead text-base">
                Ank Shastra studies the vibrational relationship between birth dates, names, and the nine Navagraha planetary forces. From personal Mulank–Bhagyank synthesis to business naming and year-ahead timing, numbers offer a remarkably clear mirror.
              </p>
              <div className="mt-6 flex gap-3.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => onNavigate('numerology')}
                  className="btn btn--wine"
                >
                  Explore Service
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('booking', { service: 'numerology' })}
                  className="btn btn--outline"
                >
                  Book Numerology Session
                </button>
              </div>
            </div>
            <div className="service-artwork">
              <ManuscriptImage
                src={IMAGES.serviceNumerology}
                alt="Engraved golden Indian numerals and 3x3 Ank Yantra grid on ivory parchment"
                loading="lazy"
              />
            </div>
          </article>

          {/* Secondary Asymmetric Pair: Astrology & Vastu */}
          <div className="service-secondary-stack">
            <article className="service-editorial-block">
              <div className="service-artwork">
                <ManuscriptImage
                  src={IMAGES.serviceAstrology}
                  alt="Traditional North Indian diamond Janam Kundali birth chart in antique gold"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="eyebrow">Vedic Jyotish</span>
                <h3 className="text-[1.65rem] mb-2">Vedic Astrology</h3>
                <p className="text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                  Janam Kundali interpretation, Dasha periods, and planetary transits (Gochar) to understand life chapters with calm foresight.
                </p>
                <div className="mt-4 flex gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onNavigate('astrology')}
                    className="btn btn--outline btn--sm"
                  >
                    Explore Service
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('booking', { service: 'astrology' })}
                    className="btn btn--wine btn--sm"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            </article>

            <article className="service-editorial-block service-editorial-block--vastu">
              <div>
                <span className="eyebrow">Spatial Harmony</span>
                <h3 className="text-[1.65rem] mb-2">Vastu Shastra</h3>
                <p className="text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                  Practical, non-structural directional alignment for homes and workspaces grounded in the Vastu Purusha Mandala.
                </p>
                <div className="mt-4 flex gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onNavigate('vastu')}
                    className="btn btn--outline btn--sm"
                  >
                    Explore Service
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('booking', { service: 'vastu' })}
                    className="btn btn--wine btn--sm"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
              <div className="service-artwork">
                <ManuscriptImage
                  src={IMAGES.serviceVastu}
                  alt="Architectural ink and gold drawing of Indian courtyard floor plan with Vastu Purusha Mandala"
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 05. MEET THE EXPERT */}
      <section className="section section--cream" id="expert">
        <div className="container-manuscript expert-layout">
          <div className="expert-portrait-frame">
            <svg className="expert-sun-halo" viewBox="0 0 360 360" aria-hidden="true">
              <circle
                cx="180"
                cy="180"
                r="158"
                fill="none"
                stroke="#C59326"
                strokeWidth="0.9"
                strokeDasharray="4 6"
              />
              <circle cx="180" cy="180" r="136" fill="none" stroke="#C59326" strokeWidth="0.6" />
              <line x1="180" y1="8" x2="180" y2="32" stroke="#C59326" strokeWidth="1" />
              <line x1="180" y1="328" x2="180" y2="352" stroke="#C59326" strokeWidth="1" />
              <line x1="8" y1="180" x2="32" y2="180" stroke="#C59326" strokeWidth="1" />
              <line x1="328" y1="180" x2="352" y2="180" stroke="#C59326" strokeWidth="1" />
            </svg>
            <ManuscriptImage
              src={IMAGES.expertPortrait}
              alt="ANANTANK Lead Numerologist and Astrologer Portrait"
              className="expert-portrait-img"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Meet the Expert</span>
            <h2 className="section-title">Acharya Vikramaditya Joshi</h2>
            <p className="lead">
              Guiding individuals, families, and founders through predictive Indian Numerology, Vedic Jyotish, and Vastu Shastra—focused on clarity, self-awareness, and practical life timing rather than ritualistic fear.
            </p>
            <ul className="expert-list">
              <li>
                Primary Specialization: Indian Numerology (Mulank, Bhagyank, Ank Yantra &amp; Name Harmony)
              </li>
              <li>
                Complementary Disciplines: Vedic Astrology (Janam Kundali) &amp; Vastu Shastra
              </li>
              <li>Teaching &amp; Mentorship: Structured foundational and practitioner courses</li>
              <li>Consultation Style: 1-on-1 predictive &amp; guidance-oriented sessions</li>
            </ul>
            <div className="flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="btn btn--outline"
              >
                Read Full Profile
              </button>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="btn btn--wine"
              >
                Schedule a Session
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 06. INTERACTIVE NUMEROLOGY CALCULATOR */}
      <section className="section section--white" id="calculator">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Interactive Ank Shastra</span>
            <h2 className="section-title">Discover Your Mulank &amp; Bhagyank</h2>
            <p className="lead">
              Enter your date of birth to compute your Birth Number (Mulank) and Destiny Number (Bhagyank) alongside their traditional Navagraha planetary rulers.
            </p>
          </div>
          <NumerologyCalculator onBookService={(s) => onNavigate('booking', { service: s })} />
        </div>
      </section>

      {/* 07. ANALYZE YOUR LIFE */}
      <section className="section section--white pt-4">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Deeper Exploration</span>
            <h2 className="section-title">Analyze Your Life</h2>
            <p className="lead">
              Explore how numbers, planetary cycles, and spatial geometry illuminate five foundational areas of life.
            </p>
          </div>

          <div className="life-pillars-grid">
            <button
              type="button"
              onClick={() => onNavigate('numerology')}
              className="life-pillar"
            >
              <div className="life-pillar-img">
                <ManuscriptImage
                  src={IMAGES.lifePersonality}
                  alt="Personality and self-understanding manuscript illustration"
                  loading="lazy"
                />
              </div>
              <h3 className="text-[1.25rem]">Personality &amp; Self-Understanding</h3>
              <p className="text-[0.86rem]" style={{ color: 'var(--ink-secondary)' }}>
                Core temperament, decision patterns, and innate gifts.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('astrology')}
              className="life-pillar"
            >
              <div className="life-pillar-img">
                <ManuscriptImage
                  src={IMAGES.lifeRelationships}
                  alt="Relationships and compatibility celestial illustration"
                  loading="lazy"
                />
              </div>
              <h3 className="text-[1.25rem]">Relationships &amp; Compatibility</h3>
              <p className="text-[0.86rem]" style={{ color: 'var(--ink-secondary)' }}>
                Emotional resonance, partnership timing, and family harmony.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('astrology')}
              className="life-pillar"
            >
              <div className="life-pillar-img">
                <ManuscriptImage
                  src={IMAGES.lifeCareer}
                  alt="Career direction Surya mandala illustration"
                  loading="lazy"
                />
              </div>
              <h3 className="text-[1.25rem]">Career Direction</h3>
              <p className="text-[0.86rem]" style={{ color: 'var(--ink-secondary)' }}>
                Navigating role transitions, leadership, and Dasha windows.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('numerology')}
              className="life-pillar"
            >
              <div className="life-pillar-img">
                <ManuscriptImage
                  src={IMAGES.lifeBusiness}
                  alt="Business growth numerology ledger illustration"
                  loading="lazy"
                />
              </div>
              <h3 className="text-[1.25rem]">Business Growth</h3>
              <p className="text-[0.86rem]" style={{ color: 'var(--ink-secondary)' }}>
                Brand naming vibrations, founder synergy, and launch timing.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('vastu')}
              className="life-pillar"
            >
              <div className="life-pillar-img">
                <ManuscriptImage
                  src={IMAGES.lifeHome}
                  alt="Home and harmony Vastu pavilion illustration"
                  loading="lazy"
                />
              </div>
              <h3 className="text-[1.25rem]">Home &amp; Harmony</h3>
              <p className="text-[0.86rem]" style={{ color: 'var(--ink-secondary)' }}>
                Directional flow, natural light, and serene living spaces.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 08. COMMUNITY & LIVE Q&A */}
      <section className="section section--cream" id="community">
        <div className="container-manuscript">
          <div className="section-header flex flex-wrap justify-between items-end gap-6 max-w-none">
            <div>
              <span className="eyebrow">Curated Dialogue</span>
              <h2 className="section-title">Community &amp; Expert Q&amp;A</h2>
              <p className="lead">
                Thoughtful questions from learners and seekers, answered directly by the ANANTANK practice after moderation.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenQuestionModal}
              className="btn btn--wine"
            >
              Ask a Question
            </button>
          </div>

          <div className="filter-row" role="group" aria-label="Filter questions by topic">
            {(['all', 'numerology', 'astrology', 'vastu'] as const).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setQaFilter(topic)}
                className={`filter-btn ${qaFilter === topic ? 'is-active' : ''}`}
              >
                {topic === 'all'
                  ? 'All Topics'
                  : topic.charAt(0).toUpperCase() + topic.slice(1)}
              </button>
            ))}
          </div>

          <div className="community-shell">
            <div>
              {visibleThreads.map((thread) => (
                <article key={thread.id} className="qa-thread">
                  <span className="form-label">
                    {thread.topicLabel} · {thread.status === 'pending' ? 'Submitted Question' : 'Expert Archive'}
                  </span>
                  <h3 className="qa-question">{thread.question}</h3>
                  <p className="qa-answer">
                    <strong>{thread.status === 'pending' ? 'Moderation Note:' : 'Expert Response:'}</strong>{' '}
                    {thread.answer}
                  </p>
                </article>
              ))}
            </div>

            <aside className="community-sidebar-box">
              <div>
                <span className="form-label">Owner Announcements</span>
                <p className="text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  Seasonal Foundations of Ank Shastra cohort registrations open next month. Syllabus previews are now available in the Knowledge Library.
                </p>
              </div>
              <div>
                <span className="form-label">Daily Insight</span>
                <p className="text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  “Numbers do not dictate fate; they illuminate the terrain so you can walk with greater awareness.”
                </p>
              </div>
              <div className="demo-banner">
                <strong>Editorial Moderation:</strong> All community questions are reviewed before official practitioner answers and announcements are published.
              </div>
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="btn btn--outline btn--sm"
              >
                Visit Full Community Space
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* 09. COURSES & LEARNING (WINE CONTRAST SECTION) */}
      <section className="section section--wine" id="courses">
        <div className="container-manuscript intro-split">
          <div>
            <span className="eyebrow">Contemporary Knowledge Library</span>
            <h2 className="section-title">Courses in Ank Shastra &amp; Jyotish</h2>
            <p className="lead" style={{ color: 'var(--ink-on-wine-muted)' }}>
              Structured, manuscript-inspired programs for sincere students who want to learn authentic Indian Numerology and Astrology from foundational principles.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="btn btn--gold"
              >
                Explore Courses
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate('course-details', { courseSlug: 'foundations-of-ank-shastra' })
                }
                className="btn btn--outline-light"
              >
                View Curriculum Preview
              </button>
            </div>
            <p className="mt-4 text-xs" style={{ color: 'var(--gold-200)' }}>
              Schedules and enrollment fees are shared upon inquiry for upcoming live cohorts.
            </p>
          </div>
          <div className="service-artwork" style={{ borderColor: 'var(--border-on-wine)' }}>
            <ManuscriptImage
              src={IMAGES.coursesLibrary}
              alt="Contemporary Indian knowledge library with open manuscripts and brass compass"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 10. POPULAR QUESTIONS */}
      <section className="section section--white">
        <div className="container-manuscript container--narrow">
          <div className="section-header section-header--center">
            <span className="eyebrow">Clarity Before Booking</span>
            <h2 className="section-title">Popular Questions</h2>
          </div>

          {FAQS.slice(0, 3).map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.q} className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="accordion-body">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. CLIENT REFLECTIONS */}
      <section className="section section--cream">
        <div className="container-manuscript">
          <div className="section-header">
            <span className="eyebrow">Client Reflections</span>
            <h2 className="section-title">Words from Consultations</h2>
          </div>

          <div className="testimonial-grid">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.author} className="testimonial-card">
                <p className="italic" style={{ color: 'var(--ink-secondary)' }}>
                  {item.quote}
                </p>
                <footer className="text-xs font-bold" style={{ color: 'var(--wine-700)' }}>
                  {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER & CONSULTATION CTA */}
      <section className="section section--white">
        <div className="container-manuscript intro-split">
          <div>
            <span className="eyebrow">Stay Connected</span>
            <h2 className="section-title">The Monthly Manuscript</h2>
            <p className="lead">
              Receive thoughtful notes on Indian Numerology, seasonal planetary transits, and upcoming course announcements.
            </p>
            <form className="newsletter-bar mt-6" onSubmit={handleNewsletterSubmit}>
              <label htmlFor="homeNewsletter" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="homeNewsletter"
                className="form-input"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn--wine">
                Subscribe
              </button>
            </form>
            {newsletterSaved && (
              <p className="demo-banner mt-3">
                Thank you for subscribing to The Monthly Manuscript. Your address has been recorded.
              </p>
            )}
          </div>

          <div
            className="p-8 rounded-[var(--radius-md)] border"
            style={{
              backgroundColor: 'var(--gold-50)',
              borderColor: 'var(--border-gold)',
            }}
          >
            <span className="eyebrow">Private Sessions</span>
            <h3 className="text-[1.75rem] mb-3">Ready for Personal Clarity?</h3>
            <p className="text-[0.95rem] mb-6" style={{ color: 'var(--ink-secondary)' }}>
              Request a 1-on-1 Numerology, Astrology, or Vastu consultation online or connect directly on WhatsApp.
            </p>
            <div className="flex gap-3.5 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="btn btn--wine"
              >
                Request Consultation
              </button>
              <a
                href="https://wa.me/919643406325"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                WhatsApp +91 96434 06325
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
