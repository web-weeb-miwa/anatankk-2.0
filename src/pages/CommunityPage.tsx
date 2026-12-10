import React, { useState } from 'react';
import { QAThread } from '../data/anantankData';

interface CommunityPageProps {
  threads: QAThread[];
  onOpenQuestionModal: () => void;
  onUpvote: (id: string) => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({
  threads,
  onOpenQuestionModal,
  onUpvote,
}) => {
  const [filter, setFilter] = useState<'all' | 'numerology' | 'astrology' | 'vastu'>('all');
  const [search, setSearch] = useState('');

  const filtered = threads.filter((t) => {
    const matchesTopic = filter === 'all' || t.topic === filter;
    const matchesQuery =
      !search.trim() ||
      t.question.toLowerCase().includes(search.toLowerCase()) ||
      t.answer.toLowerCase().includes(search.toLowerCase());
    return matchesTopic && matchesQuery;
  });

  return (
    <>
      <section className="page-hero">
        <div className="container-manuscript flex flex-wrap justify-between items-end gap-6">
          <div>
            <span className="eyebrow">Curated Dialogue</span>
            <h1 className="page-hero-title">Community &amp; Expert Q&amp;A</h1>
            <p className="lead">
              Explore answered inquiries across Ank Shastra, Vedic Jyotish, and Vastu Shastra, or submit your own question for practitioner review.
            </p>
          </div>
          <button type="button" onClick={onOpenQuestionModal} className="btn btn--wine">
            Ask a Question
          </button>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container-manuscript">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="filter-row mb-0" role="group" aria-label="Filter topics">
              {(['all', 'numerology', 'astrology', 'vastu'] as const).map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setFilter(topic)}
                  className={`filter-btn ${filter === topic ? 'is-active' : ''}`}
                >
                  {topic === 'all' ? 'All Topics' : topic.charAt(0).toUpperCase() + topic.slice(1)}
                </button>
              ))}
            </div>

            <div className="w-full sm:w-72">
              <label htmlFor="qaSearch" className="sr-only">
                Search questions
              </label>
              <input
                id="qaSearch"
                type="search"
                className="form-input"
                placeholder="Search threads..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="community-shell">
            <div>
              {filtered.length === 0 ? (
                <div className="qa-thread text-center">
                  <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                    No matching questions found. Try clearing your search or submit a new question.
                  </p>
                </div>
              ) : (
                filtered.map((thread) => (
                  <article key={thread.id} className="qa-thread">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="form-label">
                        {thread.topicLabel} · {thread.status === 'pending' ? 'Submitted · Pending Review' : 'Published Answer'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpvote(thread.id)}
                        className="text-xs font-semibold px-2.5 py-1 rounded border tabular-nums"
                        style={{
                          borderColor: 'var(--border-gold)',
                          color: 'var(--wine-700)',
                          backgroundColor: 'var(--gold-50)',
                        }}
                      >
                        Helpful · {thread.helpfulCount}
                      </button>
                    </div>
                    <h2 className="qa-question">{thread.question}</h2>
                    <p className="qa-answer">
                      <strong>{thread.status === 'pending' ? 'Queue Status:' : 'Expert Response:'}</strong>{' '}
                      {thread.answer}
                    </p>
                  </article>
                ))
              )}
            </div>

            <aside className="community-sidebar-box">
              <div>
                <span className="form-label">Owner Announcements</span>
                <p className="text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  Seasonal Foundations of Ank Shastra cohort registrations open next month. Syllabus previews are available on the Courses page.
                </p>
              </div>
              <div>
                <span className="form-label">Daily Insight</span>
                <p className="text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  “Clarity begins when curiosity replaces fear. Ask thoughtfully.”
                </p>
              </div>
              <div className="demo-banner">
                Questions submitted here are saved locally in your browser and displayed in the queue immediately.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
