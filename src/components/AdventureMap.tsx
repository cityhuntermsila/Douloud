import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MAP_INTRO, SpeakerId } from '../data/activityIntros';
import { LEVELS, MAP_SEGMENTS } from '../data/curriculum';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { CharacterMascot, MascotMood } from './CharacterMascot';
import { EmojiArtwork, LockBadge, PARK_IMAGE_URL, ParkAmbientOverlay, StarIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

interface AdventureMapProps {
  progress: number[];
  onSelectLevel: (index: number) => void;
  onOpenPractice: () => void;
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  progress,
  onSelectLevel,
  onOpenPractice,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const standRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragStateRef = useRef({
    down: false,
    dragged: false,
    startX: 0,
    scrollLeft: 0,
  });

  const [companion] = useCompanion();
  const [isDragging, setIsDragging] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [guideLine, setGuideLine] = useState<{ en: string; ar: string }>({
    en: MAP_INTRO[companion].en,
    ar: MAP_INTRO[companion].ar,
  });
  const [guideMood, setGuideMood] = useState<MascotMood>(MAP_INTRO[companion].mood);
  const [guideSeq, setGuideSeq] = useState(0);

  const presentMap = useCallback((who: SpeakerId, playSfx = true) => {
    if (playSfx) sfx.greet();
    const line = MAP_INTRO[who];
    setActiveSpeaker(who);
    setGuideLine({ en: line.en, ar: line.ar });
    setGuideMood(line.mood);
    setGuideSeq((n) => n + 1);
    speak(line.en, 0.86, who);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      const line = MAP_INTRO[companion];
      setActiveSpeaker(companion);
      setGuideLine({ en: line.en, ar: line.ar });
      setGuideMood(line.mood);
      setGuideSeq((n) => n + 1);
      speak(line.en, 0.86, companion);
    }, 150);
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isUnlocked = useCallback((i: number) => i === 0 || progress[i - 1] > 0, [progress]);
  const nextIndex = progress.findIndex((stars, i) => stars === 0 && isUnlocked(i));
  const earnedStars = progress.reduce((sum, n) => sum + (n || 0), 0);
  const maxStars = LEVELS.length * 3;

  const updateArrows = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const overflow = el.scrollWidth - el.clientWidth;
    setIsScrollable(overflow > 16);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < overflow - 8);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const targetIndex =
        nextIndex >= 0
          ? nextIndex
          : Math.max(
              0,
              LEVELS.reduce((acc, _, idx) => (isUnlocked(idx) ? idx : acc), 0)
            );
      const targetEl = standRefs.current[targetIndex];
      if (targetEl && wrap.scrollWidth > wrap.clientWidth + 16) {
        wrap.scrollTo({
          left: Math.max(0, targetEl.offsetLeft - wrap.clientWidth / 2),
          behavior: 'smooth',
        });
      }
      updateArrows();
    });
    return () => cancelAnimationFrame(raf);
  }, [isUnlocked, nextIndex, updateArrows]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.down || !wrapRef.current) return;
      const dx = e.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragStateRef.current.dragged = true;
        setIsDragging(true);
        wrapRef.current.scrollLeft = dragStateRef.current.scrollLeft - dx;
      }
    };
    const handlePointerUp = () => {
      if (!dragStateRef.current.down) return;
      dragStateRef.current.down = false;
      setIsDragging(false);
      setTimeout(() => {
        dragStateRef.current.dragged = false;
      }, 0);
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('resize', updateArrows);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !wrapRef.current) return;
    if (wrapRef.current.scrollWidth <= wrapRef.current.clientWidth + 16) return;
    dragStateRef.current = {
      down: true,
      dragged: false,
      startX: e.clientX,
      scrollLeft: wrapRef.current.scrollLeft,
    };
  };

  const scrollByDir = (dir: -1 | 1) => {
    const el = wrapRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  return (
    <section className="scr" aria-label="Adventure map" style={{ overflow: 'hidden' }}>
      <div className="map-legend">
        <div className="map-legend-row">
          <span className="sign" style={{ fontSize: 'clamp(17px,2.3vw,25px)', padding: '2px 18px' }}>
            Adventure Map · 5AP
          </span>
          <span className="map-progress-chip" aria-label={`${earnedStars} of ${maxStars} stars earned`}>
            <StarIcon on size={18} />
            <b>{earnedStars} / {maxStars}</b>
          </span>
          <button
            type="button"
            className="map-practice-cta"
            onClick={onOpenPractice}
          >
            <img src="/assets/icons/badge_homework.png?v=5" alt="" className="tab-badge-ico" draggable={false} />
            <span>Practice</span>
          </button>
        </div>
      </div>

      <div
        ref={wrapRef}
        className={`pwrap${isDragging ? ' drag' : ''}`}
        onScroll={updateArrows}
        onPointerDown={handlePointerDown}
      >
        <div className="park-stage">
          <img
            src={PARK_IMAGE_URL}
            alt="Maqam Echahid, cable car, Jardin d'Essai du Hamma, and Algiers Bay adventure map for Learn English lessons"
            className="park-art"
            referrerPolicy="no-referrer"
          />

          <ParkAmbientOverlay />

          {/* Glowing storybook trail connecting the 7 Algiers landmarks */}
          <svg
            className="park-overlay-svg"
            viewBox="0 0 1600 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Upcoming dashed trail segments */}
              {MAP_SEGMENTS.map((d, i) =>
                !isUnlocked(i + 1) ? (
                  <React.Fragment key={`locked-${i}`}>
                    <path d={d} stroke="rgba(16, 48, 66, 0.38)" strokeWidth="14" />
                    <path
                      d={d}
                      stroke="rgba(255, 252, 240, 0.88)"
                      strokeWidth="5"
                      strokeDasharray="12 14"
                    />
                  </React.Fragment>
                ) : null
              )}

              {/* Unlocked golden glowing trail segments */}
              {MAP_SEGMENTS.map((d, i) =>
                isUnlocked(i + 1) ? (
                  <React.Fragment key={`open-${i}`}>
                    <path d={d} stroke="rgba(184, 108, 8, 0.62)" strokeWidth="18" />
                    <path d={d} stroke="#ffe070" strokeWidth="10" />
                    <path
                      d={d}
                      stroke="#ffffff"
                      strokeWidth="4"
                      strokeDasharray="12 14"
                    />
                  </React.Fragment>
                ) : null
              )}
            </g>
          </svg>

          {/* Interactive 7 unit attraction pins */}
          <div>
            {LEVELS.map((level, i) => {
              const unlocked = isUnlocked(i);
              const isNext = i === nextIndex;
              return (
                <button
                  key={level.name}
                  ref={(el) => {
                    standRefs.current[i] = el;
                  }}
                  className={`stand${isNext ? ' nxt' : ''}`}
                  type="button"
                  disabled={!unlocked}
                  aria-label={`${level.name}${unlocked ? '' : ' (locked)'}`}
                  style={
                    {
                      left: `${level.x}%`,
                      top: `${level.y}%`,
                      '--d': level.d,
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    if (dragStateRef.current.dragged) {
                      dragStateRef.current.dragged = false;
                      return;
                    }
                    if (unlocked) onSelectLevel(i);
                  }}
                >
                  {isNext && <span className="playtag">Play!</span>}
                  {isNext && (
                    <span className="map-guide" aria-hidden="true">
                      <CharacterMascot
                        character={companion}
                        mood="idle"
                        look="right"
                        height="13.5cqh"
                      />
                    </span>
                  )}
                  <span
                    className="stand-pin"
                    style={{
                      background: `radial-gradient(ellipse at 50% 25%,#fff9,transparent 65%),${level.c1}`,
                    }}
                  >
                    {!unlocked && <LockBadge />}
                    <span className="stand-emojis" aria-hidden="true">
                      <EmojiArtwork emojis={level.show || ''} size="4.3cqh" gap="0.3cqh" bob />
                    </span>
                  </span>
                  <span className="stand-sign">
                    <span className="numB">{i + 1}</span>
                    <span className="stand-sign-text">
                      <span>{level.name}</span>
                      <small className="stand-ar ar">{level.ar.split('·')[0].trim()}</small>
                    </span>
                  </span>
                  <span className="st" aria-label={`${progress[i]} of 3 stars`}>
                    {[0, 1, 2].map((k) => (
                      <StarIcon key={k} on={k < progress[i]} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="map-guide-float">
        <MascotGuideBar
          compact
          speaker={activeSpeaker}
          mood={guideMood}
          en={guideLine.en}
          ar={guideLine.ar}
          reactionKey={guideSeq}
          onTapGirl={() => presentMap('girl')}
          onTapBoy={() => presentMap('boy')}
          onReplay={() => presentMap(activeSpeaker)}
        />
      </div>

      {isScrollable && (
        <>
          <button
            className="rb yel arrow"
            type="button"
            disabled={!canScrollLeft}
            onClick={() => scrollByDir(-1)}
            aria-label="Scroll left"
            style={{ left: 12 }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <button
            className="rb yel arrow"
            type="button"
            disabled={!canScrollRight}
            onClick={() => scrollByDir(1)}
            aria-label="Scroll right"
            style={{ right: 12 }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </section>
  );
};
