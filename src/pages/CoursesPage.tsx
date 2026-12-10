import React, { useState } from 'react';
import { COURSES, CourseItem, IMAGES, PageRoute } from '../data/anantankData';
import { ManuscriptImage } from '../components/ManuscriptImage';

interface CoursesPageProps {
  selectedCourseSlug?: string;
  onSelectCourse: (slug: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  selectedCourseSlug,
  onSelectCourse,
  onNavigate,
}) => {
  const activeCourse: CourseItem =
    COURSES.find((c) => c.slug === selectedCourseSlug) || COURSES[0];

  const [inquireName, setInquireName] = useState('');
  const [inquireEmail, setInquireEmail] = useState('');
  const [inquireSaved, setInquireSaved] = useState(false);

  const handleInquire = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquireName.trim() || !inquireEmail.trim()) return;
    try {
      const list = JSON.parse(localStorage.getItem('anantank_course_inquiries') || '[]');
      localStorage.setItem(
        'anantank_course_inquiries',
        JSON.stringify([
          ...list,
          {
            course: activeCourse.title,
            name: inquireName.trim(),
            email: inquireEmail.trim(),
            date: new Date().toISOString(),
          },
        ])
      );
    } catch {
      // Ignore storage error
    }
    setInquireName('');
    setInquireEmail('');
    setInquireSaved(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript page-hero-grid">
          <div>
            <span className="eyebrow">Contemporary Knowledge Library</span>
            <h1 className="page-hero-title">Structured Courses in Ank Shastra &amp; Jyotish</h1>
            <p className="lead">
              Thoughtfully paced cohorts designed for sincere learners who wish to study classical Indian Numerology, Jyotish, and Vastu with rigor and clarity.
            </p>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button type="button" onClick={() => onNavigate('booking')} className="btn btn--wine">
                Speak with Faculty
              </button>
            </div>
          </div>
          <div className="page-hero-media">
            <ManuscriptImage
              src={IMAGES.coursesLibrary}
              alt="Contemporary Indian knowledge library with open manuscripts and brass compass"
            />
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container-manuscript">
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {COURSES.map((course) => {
              const selected = course.slug === activeCourse.slug;
              return (
                <article
                  key={course.slug}
                  className="p-6 rounded-[var(--radius-lg)] border flex flex-col justify-between gap-4 transition-colors"
                  style={{
                    borderColor: selected ? 'var(--wine-base)' : 'var(--border-gold)',
                    backgroundColor: selected ? 'var(--gold-50)' : 'var(--surface-white)',
                  }}
                >
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold-700)' }}>
                      {course.discipline} · {course.level}
                    </div>
                    <h2 className="text-xl mb-2">{course.title}</h2>
                    <p className="text-sm mb-3" style={{ color: 'var(--ink-secondary)' }}>
                      {course.summary}
                    </p>
                    <p className="text-xs font-semibold tabular-nums" style={{ color: 'var(--wine-700)' }}>
                      {course.duration}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCourse(course.slug);
                      setInquireSaved(false);
                    }}
                    className={`btn btn--sm ${selected ? 'btn--wine' : 'btn--outline'}`}
                  >
                    {selected ? 'Viewing Syllabus' : 'View Curriculum'}
                  </button>
                </article>
              );
            })}
          </div>

          <div className="intent-panel">
            <div>
              <span className="eyebrow">{activeCourse.discipline} · {activeCourse.format}</span>
              <h2 className="text-3xl mb-3">{activeCourse.title}</h2>
              <p className="text-base mb-6" style={{ color: 'var(--ink-secondary)' }}>
                {activeCourse.summary}
              </p>

              <h3 className="text-lg mb-3">Module Syllabus</h3>
              <div className="grid gap-3 mb-6">
                {activeCourse.modules.map((m) => (
                  <div
                    key={m.title}
                    className="p-4 rounded-md border"
                    style={{ borderColor: 'var(--border-gold)', backgroundColor: 'var(--gold-50)' }}
                  >
                    <strong className="text-sm block mb-1" style={{ color: 'var(--wine-700)' }}>
                      {m.title}
                    </strong>
                    <span className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {m.details}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="intent-meta-grid">
              <div className="intent-meta-row">
                <dt>Learning Outcomes</dt>
                <dd>
                  <ul className="grid gap-2 mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {activeCourse.outcomes.map((o) => (
                      <li key={o}>✦ {o}</li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-gold)' }}>
                <span className="form-label block mb-3">Request Cohort Schedule &amp; Enrollment Info</span>
                <form onSubmit={handleInquire} className="grid gap-3">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your Full Name"
                    value={inquireName}
                    onChange={(e) => setInquireName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Email Address"
                    value={inquireEmail}
                    onChange={(e) => setInquireEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn--wine w-full">
                    Request Syllabus &amp; Dates
                  </button>
                </form>
                {inquireSaved && (
                  <p className="demo-banner mt-3">
                    Inquiry recorded for {activeCourse.title}. Cohort dates will be emailed to you.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
