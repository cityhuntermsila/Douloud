import React, { useEffect, useState } from 'react';
import { subscribeSpeech } from '../utils/audio';
import { VISEME_LIST, VISEME_META, VisemeId } from '../utils/lipSync';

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
  variant?: 'full' | 'portrait';
  showVisemeLabel?: boolean;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
}

type GirlPoseKey = 'idle' | 'present' | 'point' | 'explain';
type BoyPoseKey = 'idle' | 'present' | 'point' | 'explain' | 'welcome';

type PoseKey = GirlPoseKey | BoyPoseKey;

const GIRL_POSES: readonly GirlPoseKey[] = ['idle', 'present', 'point', 'explain'];
const BOY_POSES: readonly BoyPoseKey[] = ['idle', 'present', 'point', 'explain', 'welcome'];

const GIRL_IMAGES: Record<GirlPoseKey, string> = {
  idle: '/assets/mascots/lina-idle.png',
  present: '/assets/mascots/lina-present.png',
  point: '/assets/mascots/lina-point.png',
  explain: '/assets/mascots/lina-explain.png',
};

const LINA_VISEME_IMAGES: Record<VisemeId, string> = {
  rest: '/assets/mascots/lina-viseme-rest.png',
  ah: '/assets/mascots/lina-viseme-ah.png',
  eh: '/assets/mascots/lina-viseme-eh.png',
  oh: '/assets/mascots/lina-viseme-oh.png',
  oo: '/assets/mascots/lina-viseme-oo.png',
  ee: '/assets/mascots/lina-viseme-ee.png',
  fv: '/assets/mascots/lina-viseme-fv.png',
  ldt: '/assets/mascots/lina-viseme-ldt.png',
  sch: '/assets/mascots/lina-viseme-sch.png',
};

const LINA_MOUTH_IMAGES: Record<VisemeId, string> = {
  rest: '/assets/mascots/lina-mouth-rest.png',
  ah: '/assets/mascots/lina-mouth-ah.png',
  eh: '/assets/mascots/lina-mouth-eh.png',
  oh: '/assets/mascots/lina-mouth-oh.png',
  oo: '/assets/mascots/lina-mouth-oo.png',
  ee: '/assets/mascots/lina-mouth-ee.png',
  fv: '/assets/mascots/lina-mouth-fv.png',
  ldt: '/assets/mascots/lina-mouth-ldt.png',
  sch: '/assets/mascots/lina-mouth-sch.png',
};

// Exact % anchor boxes computed via template matching from normalized 300x480 Lina poses
const LINA_MOUTH_ANCHORS: Record<
  GirlPoseKey,
  { left: number; top: number; width: number; height: number }
> = {
  idle: { left: 34.66, top: 25.09, width: 31.19, height: 15.39 },
  present: { left: 34.66, top: 25.09, width: 31.19, height: 15.39 },
  point: { left: 35.01, top: 24.79, width: 32.46, height: 16.02 },
  explain: { left: 33.99, top: 24.26, width: 30.4, height: 15.0 },
};

const BOY_IMAGES: Record<BoyPoseKey, string> = {
  idle: '/assets/mascots/amine-idle.png',
  present: '/assets/mascots/amine-present.png',
  point: '/assets/mascots/amine-point.png',
  explain: '/assets/mascots/amine-explain.png',
  welcome: '/assets/mascots/amine-welcome.png',
};

const AMINE_VISEME_IMAGES: Record<VisemeId, string> = {
  rest: '/assets/mascots/amine-viseme-rest.png',
  ah: '/assets/mascots/amine-viseme-ah.png',
  eh: '/assets/mascots/amine-viseme-eh.png',
  oh: '/assets/mascots/amine-viseme-oh.png',
  oo: '/assets/mascots/amine-viseme-oo.png',
  ee: '/assets/mascots/amine-viseme-ee.png',
  fv: '/assets/mascots/amine-viseme-fv.png',
  ldt: '/assets/mascots/amine-viseme-ldt.png',
  sch: '/assets/mascots/amine-viseme-sch.png',
};

const AMINE_MOUTH_IMAGES: Record<VisemeId, string> = {
  rest: '/assets/mascots/amine-mouth-rest.png',
  ah: '/assets/mascots/amine-mouth-ah.png',
  eh: '/assets/mascots/amine-mouth-eh.png',
  oh: '/assets/mascots/amine-mouth-oh.png',
  oo: '/assets/mascots/amine-mouth-oo.png',
  ee: '/assets/mascots/amine-mouth-ee.png',
  fv: '/assets/mascots/amine-mouth-fv.png',
  ldt: '/assets/mascots/amine-mouth-ldt.png',
  sch: '/assets/mascots/amine-mouth-sch.png',
};

// Exact % anchor boxes computed via template matching from normalized 300x480 traditional Amine poses
const AMINE_MOUTH_ANCHORS: Record<
  BoyPoseKey,
  { left: number; top: number; width: number; height: number }
> = {
  idle: { left: 36.22, top: 31.85, width: 29.45, height: 11.82 },
  present: { left: 36.22, top: 31.85, width: 29.45, height: 11.82 },
  point: { left: 40.14, top: 30.88, width: 28.02, height: 11.25 },
  explain: { left: 35.55, top: 31.85, width: 29.45, height: 11.82 },
  welcome: { left: 31.55, top: 31.64, width: 29.45, height: 11.82 },
};

// Preload all Lina & Amine poses, 9 viseme portraits & 9 mouth overlays once
let preloaded = false;
function preloadMascotPoses() {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  GIRL_POSES.forEach((pose) => {
    const img = new Image();
    img.src = GIRL_IMAGES[pose];
  });
  BOY_POSES.forEach((pose) => {
    const img = new Image();
    img.src = BOY_IMAGES[pose];
  });
  VISEME_LIST.forEach((v) => {
    const aPort = new Image();
    aPort.src = AMINE_VISEME_IMAGES[v];
    const aMouth = new Image();
    aMouth.src = AMINE_MOUTH_IMAGES[v];
    const lPort = new Image();
    lPort.src = LINA_VISEME_IMAGES[v];
    const lMouth = new Image();
    lMouth.src = LINA_MOUTH_IMAGES[v];
  });
}

function moodToGirlPose(mood: MascotMood, isTalking: boolean, talkPhase: number): GirlPoseKey {
  if (isTalking) {
    const step = Math.floor(talkPhase / 6);
    if (mood === 'wave') {
      const seq: GirlPoseKey[] = ['point', 'present', 'explain'];
      return seq[step % seq.length];
    }
    if (mood === 'encourage' || mood === 'thinking' || mood === 'listening') {
      const seq: GirlPoseKey[] = ['explain', 'point', 'present'];
      return seq[step % seq.length];
    }
    if (mood === 'celebrate' || mood === 'cheer') {
      const seq: GirlPoseKey[] = ['present', 'point', 'explain'];
      return seq[step % seq.length];
    }
    const seq: GirlPoseKey[] = ['present', 'explain', 'point'];
    return seq[step % seq.length];
  }
  if (mood === 'wave') return 'point';
  if (mood === 'encourage' || mood === 'thinking' || mood === 'listening') return 'explain';
  if (mood === 'celebrate' || mood === 'cheer') return 'present';
  return 'idle';
}

function moodToBoyPose(mood: MascotMood, isTalking: boolean, talkPhase: number): BoyPoseKey {
  if (isTalking) {
    const step = Math.floor(talkPhase / 6);
    if (mood === 'wave') {
      const seq: BoyPoseKey[] = ['point', 'welcome', 'present', 'explain'];
      return seq[step % seq.length];
    }
    if (mood === 'encourage' || mood === 'thinking' || mood === 'listening') {
      const seq: BoyPoseKey[] = ['explain', 'point', 'welcome', 'present'];
      return seq[step % seq.length];
    }
    if (mood === 'celebrate' || mood === 'cheer') {
      const seq: BoyPoseKey[] = ['welcome', 'present', 'point', 'explain'];
      return seq[step % seq.length];
    }
    const seq: BoyPoseKey[] = ['present', 'explain', 'point', 'welcome'];
    return seq[step % seq.length];
  }
  if (mood === 'wave') return 'point';
  if (mood === 'encourage' || mood === 'thinking' || mood === 'listening') return 'explain';
  if (mood === 'celebrate' || mood === 'cheer') return 'welcome';
  return 'idle';
}

/**
 * Clean Multi-Pose Animated Mascot (Lina & Amine):
 * - No idle bouncing, squash-and-stretch, floating icons, or hover jitter.
 * - Movement comes strictly from real pose changes while speaking + real-time 9-viseme lip-sync.
 */
export const CharacterMascot: React.FC<CharacterMascotProps> = ({
  character,
  mood = 'idle',
  speaking,
  autoLipSync = false,
  height = 140,
  interactive = false,
  variant = 'full',
  showVisemeLabel = false,
  className = '',
  style,
  alt = '',
}) => {
  const [globalSpeech, setGlobalSpeech] = useState<{
    active: boolean;
    pulse: number;
    viseme: VisemeId;
  }>({
    active: false,
    pulse: 0,
    viseme: 'rest',
  });
  const [localPulse, setLocalPulse] = useState(0);

  useEffect(() => {
    preloadMascotPoses();
  }, []);

  useEffect(() => {
    if (!autoLipSync) return;
    return subscribeSpeech((active, pulse, sync) => {
      setGlobalSpeech({
        active,
        pulse,
        viseme: active ? sync?.viseme ?? 'ah' : 'rest',
      });
    });
  }, [autoLipSync]);

  useEffect(() => {
    if (!speaking || autoLipSync) return;
    const id = window.setInterval(() => {
      setLocalPulse((p) => p + 1);
    }, 180);
    return () => window.clearInterval(id);
  }, [speaking, autoLipSync]);

  const isTalking = speaking !== undefined ? speaking : autoLipSync && globalSpeech.active;
  const talkPhase = autoLipSync && globalSpeech.active ? globalSpeech.pulse : localPulse;
  const activeViseme: VisemeId = isTalking
    ? autoLipSync && globalSpeech.active
      ? globalSpeech.viseme
      : VISEME_LIST[talkPhase % VISEME_LIST.length]
    : 'rest';

  const isGirl = character === 'girl';
  const activePose: PoseKey = isGirl
    ? moodToGirlPose(mood, isTalking, talkPhase)
    : moodToBoyPose(mood, isTalking, talkPhase);

  // Close-up talking-head viseme portrait mode (both Lina & Amine)
  if (variant === 'portrait') {
    const visemeMeta = VISEME_META[activeViseme];
    const portraitImages = isGirl ? LINA_VISEME_IMAGES : AMINE_VISEME_IMAGES;

    return (
      <div
        className={`mascot-portrait-wrap${isTalking ? ' talking' : ''} ${className}`}
        style={{ ...style }}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt === '' ? true : undefined}
      >
        <div
          className={`mascot-portrait-rig${isGirl ? ' girl' : ' boy'}${isTalking ? ' talking' : ''}`}
          style={{
            height,
            width: height,
          }}
        >
          {VISEME_LIST.map((v) => (
            <img
              key={v}
              src={portraitImages[v]}
              alt=""
              aria-hidden="true"
              draggable={false}
              decoding="async"
              className={`mascot-viseme-img${v === activeViseme ? ' active' : ''}`}
            />
          ))}
        </div>
        {showVisemeLabel && (
          <span className={`mascot-viseme-badge${isTalking ? ' active' : ''}`}>
            <b>{visemeMeta.label}</b>
            <small>{visemeMeta.hint}</small>
          </span>
        )}
      </div>
    );
  }

  const mouthAnchor = isGirl
    ? LINA_MOUTH_ANCHORS[activePose as GirlPoseKey]
    : AMINE_MOUTH_ANCHORS[activePose as BoyPoseKey];
  const mouthImages = isGirl ? LINA_MOUTH_IMAGES : AMINE_MOUTH_IMAGES;
  const showMouthOverlay = isTalking && Boolean(mouthAnchor);

  return (
    <div
      className={`mascot-rig ${className}`}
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
      {/* Steady ground shadow */}
      <span className="mascot-shadow" aria-hidden="true" style={{ opacity: 0.26 }} />

      {/* Steady character body: only real poses & lip-sync visemes animate */}
      <div className="mascot-3d-body">
        <div className="mascot-3d-flip">
          {isGirl
            ? GIRL_POSES.map((pose) => (
                <img
                  key={pose}
                  src={GIRL_IMAGES[pose]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                  className={`mascot-3d-pose${pose === activePose ? ' active' : ''}`}
                />
              ))
            : BOY_POSES.map((pose) => (
                <img
                  key={pose}
                  src={BOY_IMAGES[pose]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                  className={`mascot-3d-pose${pose === activePose ? ' active' : ''}`}
                />
              ))}

          {/* Live feathered lip-sync mouth overlays synced to Lina & Amine active poses */}
          {mouthAnchor && (
            <div
              className={`mascot-mouth-stage${showMouthOverlay ? ' active' : ''}`}
              aria-hidden="true"
              style={{
                left: `${mouthAnchor.left}%`,
                top: `${mouthAnchor.top}%`,
                width: `${mouthAnchor.width}%`,
                height: `${mouthAnchor.height}%`,
              }}
            >
              {VISEME_LIST.map((v) => (
                <img
                  key={v}
                  src={mouthImages[v]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                  className={`mascot-mouth-layer${
                    showMouthOverlay && v === activeViseme ? ' active' : ''
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
