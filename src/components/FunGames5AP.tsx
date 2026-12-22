import React, { useEffect, useRef, useState } from 'react';
import { GAME_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadFunGamesProgress, saveFunGamesProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { MascotGuideBar } from './MascotGuideBar';

interface FunGames5APProps {
  onStartQuickQuiz: () => void;
}

type GameTab = 'riddles' | 'odd' | 'scramble' | 'memory' | 'townmap' | 'dress' | 'cleanbay';

interface FunGameConfig {
  id: GameTab;
  label: string;
  badge: string;
  barIcon: string;
  barTitle: string;
  barAr: string;
  src: string;
  iframeTitle: string;
  syncCompanion?: boolean;
}

const FUN_GAMES_CONFIG: FunGameConfig[] = [
  {
    id: 'riddles',
    label: 'Who am I?',
    badge: 'badge_quiz_time',
    barIcon: '🎭',
    barTitle: 'Who am I?',
    barAr: 'من أنا؟',
    src: '/games/who-am-i.html',
    iframeTitle: 'Who Am I Mystery Stage Game',
    syncCompanion: true,
  },
  {
    id: 'odd',
    label: 'Odd One Out',
    badge: 'badge_challenge',
    barIcon: '🎈',
    barTitle: 'Odd One Out',
    barAr: 'الكلمة الدخيلة',
    src: '/games/odd-one-out.html',
    iframeTitle: 'Odd One Out Balloons Game',
    syncCompanion: true,
  },
  {
    id: 'scramble',
    label: 'Word Scramble',
    badge: 'badge_word_games',
    barIcon: '🔤',
    barTitle: 'Word Scramble',
    barAr: 'ترتيب الحروف',
    src: '/games/word-scramble.html',
    iframeTitle: 'Word Scramble Harbour Game',
    syncCompanion: true,
  },
  {
    id: 'memory',
    label: 'Memory',
    badge: 'badge_memory_game',
    barIcon: '🃏',
    barTitle: 'Memory Cards',
    barAr: 'لعبة الذاكرة',
    src: '/games/memory-cards.html',
    iframeTitle: 'Memory Cards Courtyard Game',
    syncCompanion: true,
  },
  {
    id: 'townmap',
    label: 'Town Map',
    badge: 'badge_daily_mission',
    barIcon: '🗺️',
    barTitle: 'Town Map',
    barAr: 'خريطة المدينة',
    src: '/games/town-map.html',
    iframeTitle: 'Interactive Town Map Game',
    syncCompanion: true,
  },
  {
    id: 'dress',
    label: 'Dress Up',
    badge: 'badge_flashcards',
    barIcon: '👔',
    barTitle: 'Dressing Room',
    barAr: 'غرفة الملابس',
    src: '/games/dress-up-jobs.html',
    iframeTitle: 'Dressing Room Jobs 3D Game',
  },
  {
    id: 'cleanbay',
    label: 'Clean the Bay',
    badge: 'badge_teamwork',
    barIcon: '🌊',
    barTitle: 'Clean the Bay!',
    barAr: 'هيّا ننظّف الخليج!',
    src: '/games/clean-the-bay.html',
    iframeTitle: 'Clean the Bay Recycling Game',
  },
];

export const FunGames5AP: React.FC<FunGames5APProps> = ({ onStartQuickQuiz }) => {
  const [tab, setTab] = useState<GameTab>('riddles');
  const [embedFullscreen, setEmbedFullscreen] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>(loadFunGamesProgress);
  const [companion] = useCompanion();
  const [seedWho, setSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: GAME_TAB_INTROS.riddles[companion].en,
    ar: GAME_TAB_INTROS.riddles[companion].ar,
  });

  const activeGame = FUN_GAMES_CONFIG.find((g) => g.id === tab) || FUN_GAMES_CONFIG[0];

  const awardGame = (key: string) => {
    setProgress((prev) => {
      if ((prev[key] || 0) >= 3) return prev;
      const next = { ...prev, [key]: 3 };
      saveFunGamesProgress(next);
      return next;
    });
  };

  useEffect(() => {
    const pair = GAME_TAB_INTROS[tab];
    const line = pair[companion];
    setActiveSpeaker(companion);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    setEmbedFullscreen(false);
    stopSpeaking();
    return undefined;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  useEffect(() => {
    if (!activeGame.syncCompanion) return;
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-companion', who: companion === 'boy' ? 0 : 1 },
      window.location.origin
    );
  }, [companion, tab, activeGame.syncCompanion]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'douloud-fungame-won' && typeof e.data.key === 'string') {
        awardGame(e.data.key);
      } else if (e.data?.type === 'douloud-dress-won' && typeof e.data.job === 'string') {
        awardGame(`dress:${e.data.job}`);
      } else if (e.data?.type === 'douloud-bay-won' && typeof e.data.level === 'number') {
        awardGame(`bay:${e.data.level}`);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const presentGameSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = GAME_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const iframeSrc = activeGame.syncCompanion
    ? `${activeGame.src}?who=${seedWho}&v=1`
    : `${activeGame.src}?v=1`;

  return (
    <section className="scr fg5-scr" aria-label="Fun Games 5AP">
      <div className="top fg5-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Fun Games">
          {FUN_GAMES_CONFIG.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={tab === g.id}
              className={`pronun-mode-btn${tab === g.id ? ' cur' : ''}`}
              onClick={() => {
                sfx.tap();
                setSeedWho(companion === 'boy' ? 0 : 1);
                setTab(g.id);
              }}
            >
              <img src={`/assets/icons/${g.badge}.png?v=5`} alt="" className="tab-badge-ico" draggable={false} />
              <span>{g.label}</span>
            </button>
          ))}
        </div>

        <span className="practice-done-chip">⭐ {Object.keys(progress).length}</span>
        <button
          type="button"
          className="go alt btn-with-badge"
          style={{ minHeight: 34, padding: '2px 14px', fontSize: 13.5 }}
          onClick={onStartQuickQuiz}
        >
          <img src="/assets/icons/badge_challenge.png?v=5" alt="" className="tab-badge-ico" draggable={false} />
          <span>Quick Quiz</span>
        </button>
      </div>

      <div className="panel fg5-panel">
        <div className="fg5-body dress-active">
          <div className={`museum-embed-shell${embedFullscreen ? ' fullscreen' : ''}`}>
            <div className="museum-embed-bar">
              <span className="museum-embed-title">
                {activeGame.barIcon} {activeGame.barTitle} · <span className="ar">{activeGame.barAr}</span>
              </span>
              <button
                type="button"
                className="museum-fs-btn"
                onClick={() => {
                  sfx.tap();
                  setEmbedFullscreen((prev) => !prev);
                }}
              >
                {embedFullscreen ? '← Back to Fun Games' : '⛶ Fullscreen'}
              </button>
            </div>
            <iframe
              key={activeGame.id}
              ref={iframeRef}
              src={iframeSrc}
              title={activeGame.iframeTitle}
              className="museum-embed-frame"
              allow="autoplay; fullscreen"
            />
          </div>
        </div>

        <div className="practice-foot">
          <MascotGuideBar
            speaker={activeSpeaker}
            mood={mascotMood}
            en={feedback.en}
            ar={feedback.ar}
            reactionKey={mascotSeq}
            onTapGirl={() => presentGameSpeaker('girl')}
            onTapBoy={() => presentGameSpeaker('boy')}
            onReplay={() => {
              sfx.tap();
              setMascotSeq((n) => n + 1);
              speak(feedback.en, 0.86, activeSpeaker);
            }}
          />
        </div>
      </div>
    </section>
  );
};
