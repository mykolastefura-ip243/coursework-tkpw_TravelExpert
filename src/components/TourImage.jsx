import { useState } from 'react';

const CATEGORY_THEMES = {
  active: { gradient: 'linear-gradient(135deg, #0f766e 0%, #115e59 100%)', icon: '⛰️' },
  wellness: { gradient: 'linear-gradient(135deg, #0369a1 0%, #1d4ed8 100%)', icon: '♨️' },
  excursion: { gradient: 'linear-gradient(135deg, #b45309 0%, #92400e 100%)', icon: '🏰' },
  beach: { gradient: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)', icon: '🏖️' }
};

export default function TourImage({ src, alt, category = 'excursion', className = '' }) {
  const [hasError, setHasError] = useState(false);
  const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES.excursion;

  if (!src || hasError) {
    return (
      <div
        className={`tour-image-fallback ${className}`}
        style={{ background: theme.gradient }}
        role="img"
        aria-label={alt}
      >
        <span>{theme.icon}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`tour-image ${className}`}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}