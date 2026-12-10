/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { INITIAL_QA_THREADS, PageRoute, QAThread } from './data/anantankData';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { AskQuestionModal } from './components/AskQuestionModal';
import { HomePage } from './pages/HomePage';
import { NumerologyPage } from './pages/NumerologyPage';
import { AstrologyPage } from './pages/AstrologyPage';
import { VastuPage } from './pages/VastuPage';
import { BookingPage } from './pages/BookingPage';
import { CoursesPage } from './pages/CoursesPage';
import { CommunityPage } from './pages/CommunityPage';
import { AboutPage, ContactPage } from './pages/AboutAndContactPages';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [bookingService, setBookingService] = useState<'numerology' | 'astrology' | 'vastu' | undefined>(undefined);
  const [courseSlug, setCourseSlug] = useState<string>('foundations-of-ank-shastra');
  const [qaModalOpen, setQaModalOpen] = useState(false);

  const [threads, setThreads] = useState<QAThread[]>(() => {
    try {
      const saved = localStorage.getItem('anantank_qa_threads');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial threads
    }
    return INITIAL_QA_THREADS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('anantank_qa_threads', JSON.stringify(threads));
    } catch {
      // Ignore storage quota errors
    }
  }, [threads]);

  const handleNavigate = (
    nextRoute: PageRoute,
    options?: {
      service?: 'numerology' | 'astrology' | 'vastu';
      courseSlug?: string;
      scrollTo?: string;
    }
  ) => {
    if (options?.service) {
      setBookingService(options.service);
    }
    if (options?.courseSlug) {
      setCourseSlug(options.courseSlug);
    }
    setRoute(nextRoute);

    if (options?.scrollTo) {
      window.setTimeout(() => {
        const el = document.getElementById(options.scrollTo!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitQuestion = (newThread: QAThread) => {
    setThreads((prev) => [newThread, ...prev]);
  };

  const handleUpvote = (id: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, helpfulCount: t.helpfulCount + 1 } : t))
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader activeRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            threads={threads}
            onOpenQuestionModal={() => setQaModalOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'numerology' && <NumerologyPage onNavigate={handleNavigate} />}
        {route === 'astrology' && <AstrologyPage onNavigate={handleNavigate} />}
        {route === 'vastu' && <VastuPage onNavigate={handleNavigate} />}
        {route === 'booking' && (
          <BookingPage preselectedService={bookingService} onNavigate={handleNavigate} />
        )}
        {(route === 'courses' || route === 'course-details') && (
          <CoursesPage
            selectedCourseSlug={courseSlug}
            onSelectCourse={(slug) => setCourseSlug(slug)}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'community' && (
          <CommunityPage
            threads={threads}
            onOpenQuestionModal={() => setQaModalOpen(true)}
            onUpvote={handleUpvote}
          />
        )}
        {route === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route === 'contact' && <ContactPage />}
      </main>

      <SiteFooter onNavigate={(r) => handleNavigate(r)} />

      <AskQuestionModal
        isOpen={qaModalOpen}
        onClose={() => setQaModalOpen(false)}
        onSubmitQuestion={handleSubmitQuestion}
      />
    </div>
  );
}
