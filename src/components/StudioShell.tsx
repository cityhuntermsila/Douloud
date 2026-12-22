import React, { useEffect, useMemo, useState } from 'react';

export interface StudioBarProps {
  icon: string;
  title: string;
  ar?: string;
  starsCount?: number;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
  backLabel?: string;
  rightExtra?: React.ReactNode;
}

export const StudioBar: React.FC<StudioBarProps> = ({
  icon,
  title,
  ar,
  starsCount,
  fullscreen,
  onToggleFullscreen,
  backLabel = '← Back',
  rightExtra,
}) => (
  <div className="museum-embed-bar studio-bar">
    <div className="studio-bar-title">
      <span className="studio-bar-ico" aria-hidden="true">
        {icon}
      </span>
      <span className="museum-embed-title">
        {title}
        {ar ? <small className="studio-bar-ar ar"> · {ar}</small> : null}
      </span>
    </div>
    <div className="studio-bar-actions">
      {typeof starsCount === 'number' && (
        <span className="studio-star-pill tabular-nums" title="Stars earned">
          ⭐ {starsCount}
        </span>
      )}
      {rightExtra}
      <button
        type="button"
        className="museum-fs-btn"
        onClick={onToggleFullscreen}
        aria-pressed={fullscreen}
      >
        {fullscreen ? backLabel : '⛶ Fullscreen'}
      </button>
    </div>
  </div>
);

interface ConfettiParticle {
  id: number;
  cx: string;
  cy: string;
  rot: string;
  col: string;
  delay: string;
  size: number;
  kind: 'star' | 'dot';
}

const CONFETTI_COLORS = ['#ffc93c', '#ff6b6b', '#4ecdc4', '#a78bfa', '#34d399', '#ff9f43'];

export const ConfettiBurst: React.FC<{ burstKey: number }> = ({ burstKey }) => {
  const [active, setActive] = useState(false);

  const particles = useMemo<ConfettiParticle[]>(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2 + ((i * 37) % 10) * 0.04;
      const dist = 110 + ((i * 53) % 130);
      const cx = `${Math.round(Math.cos(angle) * dist)}px`;
      const cy = `${Math.round(Math.sin(angle) * dist - 35)}px`;
      const rot = `${(i % 2 === 0 ? 1 : -1) * (160 + ((i * 29) % 180))}deg`;
      return {
        id: i,
        cx,
        cy,
        rot,
        col: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: `${(i % 6) * 28}ms`,
        size: i % 3 === 0 ? 16 : 11,
        kind: i % 2 === 0 ? 'star' : 'dot',
      };
    });
  }, []);

  useEffect(() => {
    if (burstKey <= 0) return;
    setActive(true);
    const tid = window.setTimeout(() => setActive(false), 1100);
    return () => window.clearTimeout(tid);
  }, [burstKey]);

  if (!active) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={`${burstKey}-${p.id}`}
          className="confetti-star"
          style={
            {
              '--cx': p.cx,
              '--cy': p.cy,
              '--rot': p.rot,
              '--col': p.col,
              '--delay': p.delay,
              width: p.size,
              height: p.size,
            } as React.CSSProperties
          }
        >
          {p.kind === 'star' ? (
            <svg viewBox="0 0 24 24" width={p.size} height={p.size} fill={p.col}>
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" width={p.size} height={p.size} fill={p.col}>
              <circle cx="6" cy="6" r="5" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
};
