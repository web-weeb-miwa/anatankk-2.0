import React, { useState } from 'react';

interface ManuscriptImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
}

export const ManuscriptImage: React.FC<ManuscriptImageProps> = ({
  src,
  alt,
  className = '',
  style,
  loading = 'eager',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${className}`}
        style={{
          background: 'linear-gradient(135deg, #FCF8F0 0%, #F7EEDB 100%)',
          color: '#7F5A12',
          minHeight: '160px',
          ...style,
        }}
        role="img"
        aria-label={alt}
      >
        <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true" className="mb-2 opacity-80">
          <circle cx="24" cy="24" r="20" fill="none" stroke="#C59326" strokeWidth="1.2" />
          <polygon points="24,6 42,24 24,42 6,24" fill="none" stroke="#631D35" strokeWidth="1" />
          <circle cx="24" cy="24" r="4" fill="#C59326" />
        </svg>
        <span className="text-xs font-semibold tracking-wider uppercase">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
};
