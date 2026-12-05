import React from 'react';

interface TopHudProps {
  muted: boolean;
  totalStars: number;
  showBack: boolean;
  isOffline?: boolean;
  onToggleMute: () => void;
  onBack: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  muted,
  totalStars,
  showBack,
  isOffline = false,
  onToggleMute,
  onBack,
}) => {
  return (
    <div className="top-hud">
      <button
        className="rb blue"
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Sound on' : 'Sound off'}
        aria-pressed={!muted}
        style={{ pointerEvents: 'auto' }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" />
          {!muted ? (
            <g>
              <path d="M16.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 6a8.5 8.5 0 0 1 0 12" />
            </g>
          ) : (
            <path d="M17 9l5 6M22 9l-5 6" />
          )}
        </svg>
      </button>

      <div
        className="rb yel hud-stars"
        aria-label={`Stars collected: ${totalStars}`}
        role="status"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#star" fill="#fff" stroke="#d99100" />
        </svg>
        <b className="tabular-nums hud-stars-count">{totalStars}</b>
      </div>

      {isOffline && (
        <span className="hud-offline" role="status" aria-live="polite">
          Offline Ready
        </span>
      )}

      <span style={{ flex: 1 }} />

      {showBack && (
        <button
          className="rb red"
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{ pointerEvents: 'auto' }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="3.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
};
