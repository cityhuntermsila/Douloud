import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { subscribeSpeech } from '../utils/audio';

export type CharacterId = 'girl' | 'boy';

export type MascotMood =
  | 'idle'
  | 'wave'
  | 'celebrate'
  | 'cheer'
  | 'encourage'
  | 'thinking'
  | 'listening'
  | 'proud';

export type MascotLook = 'center' | 'left' | 'right';

export interface CharacterMascotProps {
  character: CharacterId;
  mood?: MascotMood;
  speaking?: boolean;
  autoLipSync?: boolean;
  look?: MascotLook;
  reactionKey?: number;
  height?: number | string;
  interactive?: boolean;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
}

type PoseKey = 'idle' | 'wave' | 'celebrate' | 'encourage';

const POSES: readonly PoseKey[] = ['idle', 'wave', 'celebrate', 'encourage'];

const MASCOT_IMAGES: Record<CharacterId, Record<PoseKey, string>> = {
  girl: {
    idle: '/assets/mascots/lina-idle.png',
    wave: '/assets/mascots/lina-wave.png',
    celebrate: '/assets/mascots/lina-celebrate.png',
    encourage: '/assets/mascots/lina-encourage.png',
  },
  boy: {
    idle: '/assets/mascots/amine-idle.png',
    wave: '/assets/mascots/amine-wave.png',
    celebrate: '/assets/mascots/amine-celebrate.png',
    encourage: '/assets/mascots/amine-encourage.png',
  },
};

// Preload all 8 Pixar-3D mascot poses once so pose transitions are instant with zero flicker
let preloaded = false;
function preloadMascotPoses() {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  (['girl', 'boy'] as const).forEach((ch) => {
    POSES.forEach((pose) => {
      const img = new Image();
      img.src = MASCOT_IMAGES[ch][pose];
    });
  });
}

function moodToPose(mood: MascotMood, isTalking: boolean, talkPhase: number): PoseKey {
  if (mood === 'celebrate' || mood === 'cheer') return 'celebrate';
  if (mood === 'wave') return 'wave';
  if (mood === 'encourage' || mood === 'thinking') {
    return isTalking && talkPhase % 3 !== 2 ? 'wave' : 'encourage';
  }
  if (mood === 'listening') {
    return isTalking ? 'wave' : 'encourage';
  }
  // idle / proud: switch to open-mouth speaking pose when talking
  if (isTalking) {
    return talkPhase % 4 === 3 ? 'idle' : 'wave';
  }
  return 'idle';
}

/**
 * Pixar-3D Multi-Pose Animated Mascot (Lina & Amine):
 * - 4 studio-rendered Pixar-3D clay-toy poses per character (idle, wave/talk, celebrate, encourage)
 * - Stacked preloaded transparent PNGs for zero-flicker instant pose transitions
 * - Living Motion physics (breathing, squash-and-stretch jump, wave sway, synced ground shadow)
 * - Real-time lip-sync speech cadence + animated sparkle/wave/heart FX
 */
export const CharacterMascot: React.FC<CharacterMascotProps> = ({
  character,
  mood = 'idle',
  speaking,
  autoLipSync = false,
  look = 'center',
  reactionKey = 0,
  height = 140,
  interactive = false,
  className = '',
  style,
  alt = '',
}) => {
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [bursting, setBursting] = useState(false);
  const [globalSpeech, setGlobalSpeech] = useState<{ active: boolean; pulse: number }>({
    active: false,
    pulse: 0,
  });
  const [localPulse, setLocalPulse] = useState(0);

  useEffect(() => {
    preloadMascotPoses();
  }, []);

  useEffect(() => {
    if (!autoLipSync) return;
    return subscribeSpeech((active, pulse) => {
      setGlobalSpeech({ active, pulse });
    });
  }, [autoLipSync]);

  useEffect(() => {
    if (!speaking || autoLipSync) return;
    const id = window.setInterval(() => {
      setLocalPulse((p) => p + 1);
    }, 180);
    return () => window.clearInterval(id);
  }, [speaking, autoLipSync]);

  useEffect(() => {
    if (reactionKey <= 0) return;
    setBursting(true);
    const id = window.setTimeout(() => setBursting(false), 620);
    return () => window.clearTimeout(id);
  }, [reactionKey]);

  const isTalking = speaking !== undefined ? speaking : autoLipSync && globalSpeech.active;
  const talkPhase = autoLipSync && globalSpeech.active ? globalSpeech.pulse : localPulse;
  const effectiveMood: MascotMood = hovered && mood === 'idle' ? 'wave' : mood;
  const activePose = moodToPose(effectiveMood, isTalking, talkPhase);
  const isGirl = character === 'girl';
  const phaseDelay = isGirl ? 0 : 0.45;
  // Flip girl gently when looking right so her waving arm opens toward the center/bubble
  const flipX = isGirl && look === 'right';

  const bodyAnim = useMemo(() => {
    if (reducedMotion) {
      return { y: 0, rotate: 0, scaleX: 1, scaleY: 1 };
    }
    if (effectiveMood === 'celebrate') {
      return {
        y: [0, 3, -18, -12, 2, 0],
        scaleX: [1, 1.06, 0.94, 0.98, 1.05, 1],
        scaleY: [1, 0.94, 1.06, 1.02, 0.95, 1],
        rotate: [0, -2.5, 3.5, -3, 1.5, 0],
      };
    }
    if (effectiveMood === 'cheer') {
      return {
        y: [0, -11, 0, -8, 0],
        scaleX: [1, 0.96, 1.04, 0.97, 1],
        scaleY: [1, 1.04, 0.96, 1.03, 1],
        rotate: [0, -2.5, 2.5, -1.5, 0],
      };
    }
    if (effectiveMood === 'wave') {
      return {
        y: [0, -6, 0, -4, 0],
        scaleX: [1, 0.98, 1.02, 1],
        scaleY: [1, 1.03, 0.98, 1],
        rotate: [0, -2.6, 2.6, -1.5, 0],
      };
    }
    if (effectiveMood === 'encourage') {
      return {
        y: [0, 2, -2.5, 0],
        rotate: [0, -4.5, 3.5, -2, 0],
        scaleX: [1, 1.02, 0.99, 1],
        scaleY: [1, 0.98, 1.01, 1],
      };
    }
    if (effectiveMood === 'listening') {
      return {
        y: [0, -3, 0],
        rotate: [2, 5, 2],
        scaleX: [1, 1.01, 1],
        scaleY: [1, 0.99, 1],
      };
    }
    if (effectiveMood === 'thinking') {
      return {
        y: [0, -3, 0],
        rotate: [-1.5, 1.5, -1.5],
        scaleX: 1,
        scaleY: 1,
      };
    }
    if (effectiveMood === 'proud') {
      return {
        y: [0, -5, 0],
        scaleX: [1, 0.98, 1.02, 1],
        scaleY: [1, 1.025, 0.98, 1],
        rotate: [0, 1.8, -1.8, 0],
      };
    }
    if (isTalking) {
      return {
        y: [0, -4, 0, -2.5, 0],
        scaleX: [1, 0.985, 1.02, 0.99, 1],
        scaleY: [1, 1.025, 0.985, 1.015, 1],
        rotate: [0, -2, 2, -1, 0],
      };
    }
    // Natural gentle breathing idle
    return {
      y: [0, -3.5, 0],
      scaleX: [1, 1.018, 1],
      scaleY: [1, 0.986, 1],
      rotate: [0, 1.1, -1.1, 0],
    };
  }, [effectiveMood, reducedMotion, isTalking]);

  const bodyTransition = useMemo(() => {
    if (reducedMotion) return { duration: 0.2 };
    if (effectiveMood === 'celebrate') {
      return {
        duration: 0.88,
        repeat: Infinity,
        repeatDelay: 0.2,
        ease: 'easeInOut' as const,
        delay: phaseDelay * 0.35,
      };
    }
    if (effectiveMood === 'cheer') {
      return {
        duration: 0.95,
        repeat: Infinity,
        ease: 'easeInOut' as const,
        delay: phaseDelay * 0.35,
      };
    }
    if (effectiveMood === 'encourage') {
      return { duration: 0.82, ease: 'easeInOut' as const };
    }
    if (effectiveMood === 'wave') {
      return { duration: 1.2, repeat: Infinity, ease: 'easeInOut' as const };
    }
    return {
      duration: isTalking ? 0.9 : 2.7,
      repeat: Infinity,
      ease: 'easeInOut' as const,
      delay: phaseDelay,
    };
  }, [effectiveMood, reducedMotion, isTalking, phaseDelay]);

  const shadowAnim = useMemo(() => {
    if (reducedMotion) return { scaleX: 1, opacity: 0.26 };
    if (effectiveMood === 'celebrate') {
      return {
        scaleX: [1, 1.06, 0.66, 0.74, 1.04, 1],
        opacity: [0.26, 0.3, 0.14, 0.17, 0.28, 0.26],
      };
    }
    if (effectiveMood === 'cheer') {
      return {
        scaleX: [1, 0.8, 1, 0.85, 1],
        opacity: [0.26, 0.17, 0.26, 0.19, 0.26],
      };
    }
    return {
      scaleX: [1, 0.93, 1],
      opacity: [0.26, 0.2, 0.26],
    };
  }, [effectiveMood, reducedMotion]);

  const renderEmotionFx = () => {
    if (reducedMotion) return null;

    if (effectiveMood === 'celebrate' || effectiveMood === 'cheer') {
      return (
        <svg
          className="mascot-fx-svg"
          viewBox="0 0 220 300"
          aria-hidden="true"
        >
          <motion.path
            d="M 28 34 L 31.6 43.2 L 41 46.8 L 31.6 50.4 L 28 59.6 L 24.4 50.4 L 15 46.8 L 24.4 43.2 Z"
            fill="#ffd646"
            stroke="#d48400"
            strokeWidth="1.8"
            strokeLinejoin="round"
            animate={{ y: [0, -10, 0], scale: [0.8, 1.24, 0.85], rotate: [0, 20, 0] }}
            transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '28px', originY: '47px', transformBox: 'view-box' }}
          />
          <motion.path
            d="M 192 26 L 195 34.5 L 204 37.5 L 195 40.5 L 192 49 L 189 40.5 L 180 37.5 L 189 34.5 Z"
            fill="#ff78a9"
            stroke="#c9386b"
            strokeWidth="1.7"
            strokeLinejoin="round"
            animate={{ y: [0, -12, 0], scale: [0.75, 1.2, 0.78], rotate: [0, -22, 0] }}
            transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut', delay: 0.28 }}
            style={{ originX: '192px', originY: '38px', transformBox: 'view-box' }}
          />
          {effectiveMood === 'celebrate' && (
            <motion.circle
              cx="110"
              cy="14"
              r="5.5"
              fill="#6fe4ff"
              stroke="#1b86b2"
              strokeWidth="1.6"
              animate={{ y: [0, -8, 0], scale: [0.7, 1.25, 0.7] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: 0.14 }}
              style={{ originX: '110px', originY: '14px', transformBox: 'view-box' }}
            />
          )}
        </svg>
      );
    }

    if (effectiveMood === 'listening' || isTalking) {
      return (
        <svg className="mascot-fx-svg" viewBox="0 0 220 300" aria-hidden="true">
          <g fill="none" stroke="#ffd54f" strokeWidth="3.6" strokeLinecap="round">
            <motion.path
              d="M 184 72 Q 196 84 184 96"
              animate={{ opacity: [0.25, 1, 0.25], x: [0, 3, 0] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 194 64 Q 210 84 194 104"
              animate={{ opacity: [0.15, 0.9, 0.15], x: [0, 5, 0] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            />
          </g>
        </svg>
      );
    }

    if (effectiveMood === 'wave') {
      return (
        <svg className="mascot-fx-svg" viewBox="0 0 220 300" aria-hidden="true">
          <motion.g
            fill="none"
            stroke="#ffe066"
            strokeWidth="3.4"
            strokeLinecap="round"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.92, 1.08, 0.92] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              originX: flipX ? '196px' : '24px',
              originY: '86px',
              transformBox: 'view-box',
            }}
          >
            {flipX ? (
              <>
                <path d="M 190 74 Q 200 84 194 96" />
                <path d="M 199 69 Q 211 84 203 101" />
              </>
            ) : (
              <>
                <path d="M 30 74 Q 20 84 26 96" />
                <path d="M 21 69 Q 9 84 17 101" />
              </>
            )}
          </motion.g>
        </svg>
      );
    }

    if (effectiveMood === 'encourage') {
      return (
        <svg className="mascot-fx-svg" viewBox="0 0 220 300" aria-hidden="true">
          <motion.path
            d="M 188 52 C 188 46 180 46 180 52 C 180 58 188 63 188 66 C 188 63 196 58 196 52 C 196 46 188 46 188 52 Z"
            fill="#ff7aa8"
            stroke="#c83c6d"
            strokeWidth="1.8"
            animate={{ y: [4, -6, 4], scale: [0.9, 1.16, 0.9], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '188px', originY: '56px', transformBox: 'view-box' }}
          />
        </svg>
      );
    }

    return null;
  };

  return (
    <motion.div
      className={`mascot-rig ${className}`}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      animate={
        bursting && !reducedMotion
          ? { scale: [1, 1.1, 0.96, 1.03, 1] }
          : { scale: 1 }
      }
      transition={{ duration: 0.45, ease: 'easeOut' }}
      style={{
        height,
        width: 'auto',
        aspectRatio: '300 / 480',
        display: 'inline-flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        flex: 'none',
        userSelect: 'none',
        pointerEvents: interactive ? 'auto' : 'none',
        position: 'relative',
        ...style,
      }}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt === '' ? true : undefined}
    >
      {/* Dynamic ground shadow synced to jump arc */}
      <motion.span
        className="mascot-shadow"
        aria-hidden="true"
        animate={shadowAnim}
        transition={bodyTransition}
      />

      {/* Floating emotion particles */}
      {renderEmotionFx()}

      {/* Pixar-3D multi-pose character body with living Motion physics */}
      <motion.div
        className="mascot-3d-body"
        animate={bodyAnim}
        transition={bodyTransition}
        style={{
          transformOrigin: '50% 96%',
        }}
      >
        <div
          className="mascot-3d-flip"
          style={{
            transform: flipX ? 'scaleX(-1)' : undefined,
          }}
        >
          {POSES.map((pose) => (
            <img
              key={pose}
              src={MASCOT_IMAGES[character][pose]}
              alt=""
              aria-hidden="true"
              draggable={false}
              decoding="async"
              className={`mascot-3d-pose${pose === activePose ? ' active' : ''}`}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
