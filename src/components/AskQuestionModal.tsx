import React, { useState } from 'react';
import { QAThread } from '../data/anantankData';

interface AskQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitQuestion: (newThread: QAThread) => void;
}

export const AskQuestionModal: React.FC<AskQuestionModalProps> = ({
  isOpen,
  onClose,
  onSubmitQuestion,
}) => {
  const [topic, setTopic] = useState<'numerology' | 'astrology' | 'vastu'>('numerology');
  const [author, setAuthor] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  if (!isOpen) return null;

  const topicLabels: Record<'numerology' | 'astrology' | 'vastu', string> = {
    numerology: 'Numerology',
    astrology: 'Astrology',
    vastu: 'Vastu',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    const newThread: QAThread = {
      id: `qa-${Date.now()}`,
      topic,
      topicLabel: topicLabels[topic],
      question: questionText.trim(),
      answer:
        'Thank you for your inquiry. Your question has been logged in the community queue and will receive an official practitioner response after editorial review.',
      author: author.trim() || 'Community Member',
      status: 'pending',
      helpfulCount: 1,
    };

    onSubmitQuestion(newThread);
    setSubmittedNotice(true);
    setQuestionText('');
    setAuthor('');
  };

  const handleClose = () => {
    setSubmittedNotice(false);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qaModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="modal-dialog">
        <div className="flex justify-between items-center mb-4">
          <h3 id="qaModalTitle" className="text-2xl">
            Ask the Expert
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="w-10 h-10 flex items-center justify-center rounded-md text-xl"
            style={{ color: 'var(--wine-700)' }}
          >
            ×
          </button>
        </div>

        <p className="text-sm mb-5" style={{ color: 'var(--ink-secondary)' }}>
          All community questions undergo moderation before receiving an official practitioner response.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="qaTopic" className="form-label">
              Topic
            </label>
            <select
              id="qaTopic"
              className="form-select"
              value={topic}
              onChange={(e) =>
                setTopic(e.target.value as 'numerology' | 'astrology' | 'vastu')
              }
            >
              <option value="numerology">Indian Numerology</option>
              <option value="astrology">Vedic Astrology</option>
              <option value="vastu">Vastu Shastra</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="qaAuthor" className="form-label">
              Your Name (Optional)
            </label>
            <input
              id="qaAuthor"
              type="text"
              className="form-input"
              placeholder="e.g., Priya Nair"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="qaQuestionText" className="form-label">
              Your Question
            </label>
            <textarea
              id="qaQuestionText"
              rows={3}
              className="form-textarea"
              placeholder="Write your question clearly..."
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn--wine w-full">
            Submit Question
          </button>
        </form>

        {submittedNotice && (
          <p className="demo-banner mt-4">
            Your question has been added to the community thread queue for practitioner review.
          </p>
        )}
      </div>
    </div>
  );
};
