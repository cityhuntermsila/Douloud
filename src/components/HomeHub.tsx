import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HOME_INTRO } from '../data/activityIntros';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { CharacterMascot, MascotMood } from './CharacterMascot';
import { EmojiArtwork, HOME_ISLAND_IMAGE_URL } from './FairSprites';

interface HomeHubProps {
  onOpenFun: () => void;
  onOpenMap: () => void;
  onOpenWriting: () => void;
  onOpenPronunciation: () => void;
  onOpenPractice: () => void;
  onOpenSituations: () => void;
  onOpenPortal?: () => void;
  portalLabel?: string;
}

const GIRL_GREETINGS: Array<{ en: string; ar: string; mood: MascotMood }> = [
  {
    en: "Hello! Ready for 5th Grade English?",
    ar: 'مرحباً! هل أنت مستعد لإنجليزية السنة الخامسة؟',
    mood: 'wave',
  },
  {
    en: "Let's explore jobs, hobbies and travelling!",
    ar: 'هيا نستكشف المهن والهوايات والسفر!',
    mood: 'cheer',
  },
  {
    en: 'Try the Writing Lab and speak in English!',
    ar: 'جرّب مختبر الكتابة وتحدّث بالإنجليزية!',
    mood: 'celebrate',
  },
];

const BOY_GREETINGS: Array<{ en: string; ar: string; mood: MascotMood }> = [
  {
    en: "Hi! I'm Amine. Let's master 5AP lessons!",
    ar: 'أهلاً! أنا أمين، هيا نتقن دروس السنة الخامسة!',
    mood: 'wave',
  },
  {
    en: 'Play Fun Games and explore the Town Map!',
    ar: 'العب الألعاب الممتعة واستكشف خريطة المدينة!',
    mood: 'cheer',
  },
  {
    en: "You're a 5AP English star!",
    ar: 'أنت نجم الإنجليزية في السنة الخامسة!',
    mood: 'celebrate',
  },
];

export const HomeHub: React.FC<HomeHubProps> = ({
  onOpenFun,
  onOpenMap,
  onOpenWriting,
  onOpenPronunciation,
  onOpenPractice,
  onOpenSituations,
  onOpenPortal,
  portalLabel = '← Main Site',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({ down: false, dragged: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [girlMood, setGirlMood] = useState<MascotMood>('wave');
  const [boyMood, setBoyMood] = useState<MascotMood>('idle');
  const [girlReaction, setGirlReaction] = useState(0);
  const [boyReaction, setBoyReaction] = useState(0);
  const [activeSpeaker, setActiveSpeaker] = useState<'girl' | 'boy' | null>(null);
  const [greetBubble, setGreetBubble] = useState<{
    who: 'girl' | 'boy';
    en: string;
    ar: string;
  } | null>(null);
  const greetIdxRef = useRef({ girl: 0, boy: 0 });
  const greetTimerRef = useRef<number | null>(null);
  const ambientTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const autoIntroId = window.setTimeout(() => {
      const line = HOME_INTRO.girl;
      setActiveSpeaker('girl');
      setGirlMood(line.mood);
      setBoyMood('proud');
      setGirlReaction((n) => n + 1);
      setGreetBubble({ who: 'girl', en: line.en, ar: line.ar });
      speak(line.en, 0.86, 'girl');

      if (greetTimerRef.current !== null) window.clearTimeout(greetTimerRef.current);
      greetTimerRef.current = window.setTimeout(() => {
        greetTimerRef.current = null;
        setGreetBubble(null);
        setActiveSpeaker(null);
        setGirlMood('idle');
        setBoyMood('idle');
      }, 4800);
    }, 180);

    let turn: 'girl' | 'boy' = 'boy';
    const intervalId = window.setInterval(() => {
      if (greetTimerRef.current !== null) return;
      const who = turn;
      turn = turn === 'girl' ? 'boy' : 'girl';
      if (who === 'girl') {
        setGirlMood('wave');
      } else {
        setBoyMood('wave');
      }
      ambientTimerRef.current = window.setTimeout(() => {
        if (greetTimerRef.current !== null) return;
        setGirlMood('idle');
        setBoyMood('idle');
      }, 2200);
    }, 8500);

    return () => {
      window.clearTimeout(autoIntroId);
      window.clearInterval(intervalId);
      if (greetTimerRef.current !== null) window.clearTimeout(greetTimerRef.current);
      if (ambientTimerRef.current !== null) window.clearTimeout(ambientTimerRef.current);
      stopSpeaking();
    };
  }, []);

  const triggerGreet = (who: 'girl' | 'boy') => {
    sfx.greet();
    const list = who === 'girl' ? GIRL_GREETINGS : BOY_GREETINGS;
    const idx = greetIdxRef.current[who] % list.length;
    greetIdxRef.current[who] += 1;
    const line = list[idx];

    speak(line.en, 0.86, who);
    setActiveSpeaker(who);
    if (who === 'girl') {
      setGirlMood(line.mood);
      setBoyMood('proud');
      setGirlReaction((n) => n + 1);
    } else {
      setBoyMood(line.mood);
      setGirlMood('proud');
      setBoyReaction((n) => n + 1);
    }
    setGreetBubble({ who, en: line.en, ar: line.ar });

    if (greetTimerRef.current !== null) window.clearTimeout(greetTimerRef.current);
    greetTimerRef.current = window.setTimeout(() => {
      greetTimerRef.current = null;
      setGreetBubble(null);
      setActiveSpeaker(null);
      setGirlMood('idle');
      setBoyMood('idle');
    }, 3000);
  };

  const centerStage = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (el.scrollWidth > el.clientWidth + 4) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(centerStage);
    window.addEventListener('resize', centerStage);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', centerStage);
    };
  }, [centerStage]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.down || !wrapRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragRef.current.dragged = true;
        setIsDragging(true);
        wrapRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
      }
    };
    const onUp = () => {
      if (!dragRef.current.down) return;
      dragRef.current.down = false;
      setIsDragging(false);
      setTimeout(() => {
        dragRef.current.dragged = false;
      }, 0);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !wrapRef.current) return;
    if (wrapRef.current.scrollWidth <= wrapRef.current.clientWidth + 4) return;
    dragRef.current = {
      down: true,
      dragged: false,
      startX: e.clientX,
      scrollLeft: wrapRef.current.scrollLeft,
    };
  };

  const guardClick = (action: () => void) => () => {
    if (dragRef.current.dragged) {
      dragRef.current.dragged = false;
      return;
    }
    action();
  };

  return (
    <section className="scr" aria-label="DOULOUD 5AP" style={{ overflow: 'hidden' }}>
      {onOpenPortal && (
        <div className="home-top-controls">
          <button
            type="button"
            className="portal-return-btn"
            onClick={onOpenPortal}
            aria-label="Return to DOULOUD main site"
          >
            {portalLabel}
          </button>
        </div>
      )}

      {/* Top title crest floating in the blue sky */}
      <div className="home-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="blink" aria-hidden="true">
            <EmojiArtwork emojis="✨" size={24} />
          </span>
          <h1
            className="sign"
            style={{
              fontSize: 'clamp(22px,3.2vw,36px)',
              padding: '3px 22px',
              whiteSpace: 'normal',
              margin: 0,
            }}
          >
            DOULOUD · 5AP
          </h1>
          <span
            className="blink"
            aria-hidden="true"
            style={{ animationDelay: '.7s' }}
          >
            <EmojiArtwork emojis="✨" size={24} />
          </span>
        </div>
        <p className="fair-caption ar" style={{ margin: 0, fontSize: 14, padding: '3px 14px' }}>
          مشروع دولود · السنة الخامسة ابتدائي
        </p>
      </div>

      {/* Floating Sky Island Fun Fair */}
      <div
        ref={wrapRef}
        className={`island-wrap${isDragging ? ' drag' : ''}`}
        onPointerDown={handlePointerDown}
      >
        <svg
          className="park-overlay-svg"
          viewBox="0 0 1344 768"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <use className="drift" href="#cloud" x="14" y="130" width="130" height="54" />
          <use
            className="drift"
            style={{ animationDelay: '-5s' }}
            href="#cloud"
            x="1195"
            y="110"
            width="136"
            height="56"
          />
          <use
            className="drift"
            style={{ animationDelay: '-9s' }}
            href="#cloud"
            x="38"
            y="610"
            width="145"
            height="60"
          />
          <use
            className="drift"
            style={{ animationDelay: '-3s' }}
            href="#cloud"
            x="1170"
            y="620"
            width="150"
            height="62"
          />
        </svg>

        <div className="island-stage">
          <img
            src={HOME_ISLAND_IMAGE_URL}
            alt="Floating sky island fun fair with ferris wheel, carousel, giant teddy bears, hot air balloon, and bridges"
            className="island-art"
            referrerPolicy="no-referrer"
          />

          <svg
            className="park-overlay-svg"
            viewBox="0 0 1024 768"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="#fff8c4" opacity="0.9">
              <circle className="glint" cx="252" cy="196" r="4.5" />
              <circle className="glint" style={{ animationDelay: '-0.8s' }} cx="412" cy="138" r="4" />
              <circle className="glint" style={{ animationDelay: '-1.6s' }} cx="585" cy="96" r="4" />
              <circle className="glint" style={{ animationDelay: '-0.4s' }} cx="712" cy="240" r="4.5" />
              <circle className="glint" style={{ animationDelay: '-2.1s' }} cx="390" cy="488" r="3.5" />
            </g>
          </svg>

          {/* 1. Fun Games — Riddles, Odd One Out, Word Scramble, Memory & Town Map */}
          <button
            className="landmark"
            type="button"
            onClick={guardClick(onOpenFun)}
            aria-label="Fun Games: riddles, word scramble, memory, and town map"
            style={
              {
                left: '23%',
                top: '34%',
                '--lm-l': '#ff9e7d',
                '--lm-c': '#e04d3c',
                '--lm-d': '#a82d1f',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span className="landmark-medallion float-slow" aria-hidden="true">
              <EmojiArtwork emojis="🎡" size="6.8cqh" />
            </span>
            <span className="landmark-sign">
              Fun Games
              <span className="landmark-sub ar">ألغاز وخريطة المدينة</span>
            </span>
          </button>

          {/* 2. Learn English — 6 Workbook Lessons */}
          <button
            className="landmark featured"
            type="button"
            onClick={guardClick(onOpenMap)}
            aria-label="Learn English: the 6 lessons adventure map"
            style={
              {
                left: '50%',
                top: '44%',
                '--lm-l': '#ffe985',
                '--lm-c': '#f5a623',
                '--lm-d': '#b86c08',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span className="landmark-medallion" aria-hidden="true">
              <span className="landmark-tag">Play!</span>
              <EmojiArtwork emojis="🎪" size="8.2cqh" />
            </span>
            <span className="landmark-sign">
              Learn English
              <span className="landmark-sub ar">6 دروس · 3 محاور رسمية</span>
            </span>
          </button>

          {/* 3. Writing Lab — Reorder, Punctuation, Separate, Mistakes, Cards & Dictation */}
          <button
            className="landmark"
            type="button"
            onClick={guardClick(onOpenWriting)}
            aria-label="Writing Lab: word order, punctuation, paragraphs, and dictation"
            style={
              {
                left: '34%',
                top: '68%',
                '--lm-l': '#8ae8ff',
                '--lm-c': '#209cc9',
                '--lm-d': '#12658a',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span
              className="landmark-medallion float-slow"
              style={{ animationDelay: '-1.1s' }}
              aria-hidden="true"
            >
              <EmojiArtwork emojis="✏️" size="6.4cqh" />
            </span>
            <span className="landmark-sign">
              Writing Lab
              <span className="landmark-sub ar">ترتيب، ترقيم، فقرة، إملاء</span>
            </span>
          </button>

          {/* 4. Describe a situation — 9 Picture Scenes & 3 Picture Stories */}
          <button
            className="landmark"
            type="button"
            onClick={guardClick(onOpenSituations)}
            aria-label="Describe a situation: 9 picture scenes and 3 picture stories"
            style={
              {
                left: '76%',
                top: '40%',
                '--lm-l': '#e4a6ff',
                '--lm-c': '#9248c7',
                '--lm-d': '#632891',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span
              className="landmark-medallion float-slow"
              style={{ animationDelay: '-2.2s' }}
              aria-hidden="true"
            >
              <EmojiArtwork emojis="🎈" size="6.8cqh" />
            </span>
            <span className="landmark-sign">
              Describe a situation
              <span className="landmark-sub ar">9 مشاهد · 3 قصص مصوّرة</span>
            </span>
          </button>

          {/* 5. Pronunciation — Target Sounds, Classify & Intonation */}
          <button
            className="landmark"
            type="button"
            onClick={guardClick(onOpenPronunciation)}
            aria-label="Pronunciation: target sounds, classify, and intonation"
            style={
              {
                left: '67%',
                top: '68%',
                '--lm-l': '#ffc670',
                '--lm-c': '#ef7b16',
                '--lm-d': '#b34f06',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span
              className="landmark-medallion float-slow"
              style={{ animationDelay: '-1.6s' }}
              aria-hidden="true"
            >
              <EmojiArtwork emojis="🎤" size="6.4cqh" />
            </span>
            <span className="landmark-sign">
              Pronunciation
              <span className="landmark-sub ar">الصوتيات والتنغيم</span>
            </span>
          </button>

          {/* 6. Practice — Reading T/F, Fill Gaps, Choose & Match */}
          <button
            className="landmark"
            type="button"
            onClick={guardClick(onOpenPractice)}
            aria-label="Practice: reading, fill gaps, choose, and match exercises"
            style={
              {
                left: '50%',
                top: '77%',
                '--lm-l': '#86f097',
                '--lm-c': '#2ea344',
                '--lm-d': '#1a6e2b',
              } as React.CSSProperties
            }
          >
            <span className="landmark-halo" aria-hidden="true" />
            <span
              className="landmark-medallion float-slow"
              style={{ animationDelay: '-0.5s' }}
              aria-hidden="true"
            >
              <EmojiArtwork emojis="🧩" size="6.4cqh" />
            </span>
            <span className="landmark-sign">
              Practice
              <span className="landmark-sub ar">قراءة، فراغات، اختيار، ربط</span>
            </span>
          </button>
        </div>
      </div>

      {/* Lina & Amine Mascots */}
      <button
        type="button"
        className="home-greeter left"
        onClick={() => triggerGreet('girl')}
        aria-label="Say hello to Lina"
      >
        {greetBubble?.who === 'girl' && (
          <span className="greeter-bubble">
            {greetBubble.en}
            <small className="ar">{greetBubble.ar}</small>
          </span>
        )}
        <CharacterMascot
          character="girl"
          mood={girlMood}
          look="right"
          autoLipSync={activeSpeaker === 'girl'}
          reactionKey={girlReaction}
          interactive
          height="clamp(146px, 25dvh, 220px)"
        />
        <span className="greeter-name">Lina</span>
      </button>

      <button
        type="button"
        className="home-greeter right"
        onClick={() => triggerGreet('boy')}
        aria-label="Say hello to Amine"
      >
        {greetBubble?.who === 'boy' && (
          <span className="greeter-bubble">
            {greetBubble.en}
            <small className="ar">{greetBubble.ar}</small>
          </span>
        )}
        <CharacterMascot
          character="boy"
          mood={boyMood}
          look="left"
          autoLipSync={activeSpeaker === 'boy'}
          reactionKey={boyReaction}
          interactive
          height="clamp(146px, 25dvh, 220px)"
        />
        <span className="greeter-name">Amine</span>
      </button>

      {/* Mobile bottom dock */}
      <nav className="mobile-dock" aria-label="Park attractions">
        <button type="button" onClick={onOpenMap}>
          <EmojiArtwork emojis="🎪" size={22} />
          Learn
        </button>
        <button type="button" onClick={onOpenPractice}>
          <EmojiArtwork emojis="🧩" size={22} />
          Practice
        </button>
        <button type="button" onClick={onOpenFun}>
          <EmojiArtwork emojis="🎡" size={22} />
          Games
        </button>
        <button type="button" onClick={onOpenWriting}>
          <EmojiArtwork emojis="✏️" size={22} />
          Write
        </button>
        <button type="button" onClick={onOpenPronunciation}>
          <EmojiArtwork emojis="🎤" size={22} />
          Speak
        </button>
        <button type="button" onClick={onOpenSituations}>
          <EmojiArtwork emojis="🎈" size={22} />
          Scenes
        </button>
      </nav>
    </section>
  );
};
