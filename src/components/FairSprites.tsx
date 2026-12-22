import React from 'react';
import { VocabItem } from '../data/curriculum';
import { getIconUrl, getVocabIconUrl, splitVisualTokens } from '../utils/iconAssets';

export const PARK_IMAGE_URL = '/assets/backgrounds/douloud-learn-maqam.jpg';
export const HOME_ISLAND_IMAGE_URL = '/assets/backgrounds/douloud-casbah-island.jpg';

export const FairSvgDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <path
        id="star"
        d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z"
      />
      <symbol id="cloud" viewBox="0 0 120 50">
        <g fill="#fff" opacity=".82">
          <ellipse cx="60" cy="33" rx="52" ry="14" />
          <ellipse cx="44" cy="24" rx="22" ry="17" />
          <ellipse cx="74" cy="20" rx="24" ry="19" />
        </g>
      </symbol>
    </defs>
  </svg>
);

export const FairBackground: React.FC<{ soft?: boolean; imageUrl?: string }> = ({
  soft = false,
  imageUrl = HOME_ISLAND_IMAGE_URL,
}) => (
  <div className={`bgs-wrap${soft ? ' soft' : ''}`} aria-hidden="true">
    <img
      src={imageUrl}
      alt=""
      className="bgs-img"
      referrerPolicy="no-referrer"
    />
    {soft && <div className="bgs-scrim" />}
  </div>
);

/** Subtle sunlit sparkles aligned to the 1600x900 Bay of Algiers water & Jardin d'Essai fountains */
export const ParkAmbientOverlay: React.FC = () => (
  <svg
    className="park-overlay-svg"
    viewBox="0 0 1600 900"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <g fill="#fffdf2" opacity="0.88">
      {/* Bay of Algiers sunlit sea sparkles */}
      <circle className="glint" cx="890" cy="312" r="4" />
      <circle className="glint" style={{ animationDelay: '-0.8s' }} cx="1030" cy="296" r="4.5" />
      <circle className="glint" style={{ animationDelay: '-1.6s' }} cx="1175" cy="318" r="3.5" />
      <circle className="glint" style={{ animationDelay: '-0.4s' }} cx="1295" cy="272" r="4" />
      {/* Jardin d'Essai fountain sparkles */}
      <circle className="glint" style={{ animationDelay: '-1.2s' }} cx="1028" cy="706" r="4" />
      <circle className="glint" style={{ animationDelay: '-2.0s' }} cx="1142" cy="596" r="3.5" />
      <circle className="glint" style={{ animationDelay: '-0.5s' }} cx="1282" cy="672" r="3.5" />
    </g>
  </svg>
);

export const StarIcon: React.FC<{ on: boolean; size?: number }> = ({ on, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <use
      href="#star"
      fill={on ? '#ffc933' : '#e6e9ee'}
      stroke={on ? '#d98a00' : '#9aa6b2'}
    />
  </svg>
);

export const LockBadge: React.FC = () => (
  <span className="lock" aria-hidden="true">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#5c6b78"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" fill="#e5ecf0" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  </span>
);

export const SpeakerIcon: React.FC<{ size?: number; waves?: 1 | 2 }> = ({
  size = 24,
  waves = 2,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    {waves === 2 && <path d="M19 6a8.5 8.5 0 0 1 0 12" />}
  </svg>
);

const NUM_PALETTES: Array<[string, string, string]> = [
  ['#72d5f5', '#1d86b8', '#0f567d'], // 0
  ['#ff9878', '#e04836', '#a82a1b'], // 1
  ['#ffdc6b', '#ee9a18', '#b56c07'], // 2
  ['#7ee287', '#2fa143', '#1d702c'], // 3
  ['#c997fa', '#8642d6', '#5b229e'], // 4
  ['#69d4ff', '#1b8fd9', '#0e5c94'], // 5
  ['#ff8ab8', '#e64282', '#a82357'], // 6
  ['#ffb35c', '#e67617', '#a64d07'], // 7
  ['#65e0c2', '#1ea385', '#116b57'], // 8
  ['#91a7ff', '#4b63d9', '#2c3ea3'], // 9
  ['#ffd64f', '#e58e12', '#a85f05'], // 10
];

/** Renders one or more emojis (or a vocabulary word) as crisp glossy 3D illustrations */
export const EmojiArtwork: React.FC<{
  emojis: string;
  word?: string;
  size: number | string;
  gap?: number | string;
  bob?: boolean;
  className?: string;
}> = ({ emojis, word, size, gap = 4, bob = false, className = '' }) => {
  const dim = typeof size === 'number' ? `${size}px` : size;

  if (word) {
    const wordUrl = getVocabIconUrl(word, emojis);
    if (wordUrl) {
      return (
        <span
          className={`art-strip ${className}`}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}
        >
          <img
            src={wordUrl}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
            className={`art-3d${bob ? ' bob' : ''}`}
            style={{ width: dim, height: dim, objectFit: 'contain', display: 'block', flex: 'none' }}
          />
        </span>
      );
    }
  }

  const tokens = splitVisualTokens(emojis);

  if (tokens.length === 0) {
    return (
      <span className={className} style={{ fontSize: dim, lineHeight: 1 }}>
        {emojis}
      </span>
    );
  }

  return (
    <span
      className={`art-strip ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap,
        lineHeight: 1,
      }}
    >
      {tokens.map((tok, idx) => {
        const url = getIconUrl(tok);
        const delayStyle = bob ? { animationDelay: `-${idx * 0.6}s` } : undefined;
        if (!url) {
          return (
            <span
              key={`${tok}-${idx}`}
              className={bob ? 'bob' : undefined}
              style={{ fontSize: dim, lineHeight: 1, ...delayStyle }}
            >
              {tok}
            </span>
          );
        }
        return (
          <img
            key={`${tok}-${idx}`}
            src={url}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
            className={`art-3d${bob ? ' bob' : ''}`}
            style={{
              width: dim,
              height: dim,
              objectFit: 'contain',
              display: 'block',
              flex: 'none',
              ...delayStyle,
            }}
          />
        );
      })}
    </span>
  );
};

export const ItemVisual: React.FC<{ item: VocabItem; size: number }> = ({ item, size }) => {
  if (item.day) {
    const w = Math.max(46, Math.round(size * 1.45));
    const h = Math.max(46, Math.round(size * 1.38));
    return (
      <span
        className="v v-day-card"
        style={{ width: `${w}px`, height: `${h}px` }}
        aria-hidden="true"
      >
        <span className="v-day-top">
          <i />
          <i />
        </span>
        <span className="v-day-txt" style={{ fontSize: `${Math.round(size * 0.48)}px` }}>
          {item.w.slice(0, 3).toUpperCase()}
        </span>
      </span>
    );
  }

  if (item.p) {
    const imgSize = Math.round(size * 1.45);
    return (
      <span className="v v-art-wrap" aria-hidden="true">
        <EmojiArtwork emojis={item.p} size={imgSize} />
      </span>
    );
  }

  if (item.c) {
    const orbSize = Math.round(size * 1.24);
    const isLight = item.c.toLowerCase() === '#ffffff' || item.c.toLowerCase() === '#fdd835';
    return (
      <span
        className={`v v-color-orb${isLight ? ' light' : ''}`}
        style={
          {
            width: `${orbSize}px`,
            height: `${orbSize}px`,
            '--orb': item.c,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
    );
  }

  const numVal = Number(item.n);
  const pal = NUM_PALETTES[Number.isFinite(numVal) ? numVal % NUM_PALETTES.length : 0];
  const tileW = Math.max(44, Math.round(size * 1.42));
  const tileH = Math.max(44, Math.round(size * 1.38));
  const showDots = Number.isFinite(numVal) && numVal > 0 && numVal <= 10;

  return (
    <span
      className="v v-num-tile"
      style={
        {
          minWidth: `${tileW}px`,
          height: `${tileH}px`,
          '--nl': pal[0],
          '--nc': pal[1],
          '--nd': pal[2],
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <span className="v-num-digit" style={{ fontSize: `${Math.round(size * 0.84)}px` }}>
        {item.n}
      </span>
      {showDots && (
        <span className="v-num-dots">
          {Array.from({ length: numVal }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      )}
    </span>
  );
};
