import React, { useEffect, useRef, useState } from 'react';
import { SpeakerId, WRITING_TAB_INTROS } from '../data/activityIntros';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadWritingProgress, saveWritingProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { MascotGuideBar } from './MascotGuideBar';

type WTab = 'reorder' | 'punctuation' | 'separate' | 'mistakes' | 'cards' | 'dictation';

const WRITING_APPS: Record<
  WTab,
  {
    label: string;
    badge: string;
    barIcon: string;
    barTitle: string;
    barAr: string;
    src: string;
    iframeTitle: string;
  }
> = {
  reorder: {
    label: '1. Reorder',
    badge: 'badge_word_games',
    barIcon: '🚂',
    barTitle: 'Sentence Train Builder',
    barAr: 'قطار ترتيب الكلمات',
    src: '/games/writing-reorder.html',
    iframeTitle: 'Sentence Train Reorder Studio',
  },
  punctuation: {
    label: '2. Capitals & ? .',
    badge: 'badge_grammar',
    barIcon: '🔤',
    barTitle: 'Capital & Punctuation Stamps',
    barAr: 'ورشة الحروف الكبيرة والترقيم',
    src: '/games/writing-punctuation.html',
    iframeTitle: 'Capital and Punctuation Stamp Workshop',
  },
  separate: {
    label: '3. Separate',
    badge: 'badge_spelling',
    barIcon: '✂️',
    barTitle: 'Scissor Snip Arcade',
    barAr: 'لعبة فصل الكلمات بالمقص',
    src: '/games/writing-separate.html',
    iframeTitle: 'Scissor Snip Word Separation Arcade',
  },
  mistakes: {
    label: '4. Mistakes',
    badge: 'badge_homework',
    barIcon: '🔍',
    barTitle: 'Grammar Detective',
    barAr: 'مفتّش الأخطاء النحوية',
    src: '/games/writing-mistakes.html',
    iframeTitle: 'Grammar Detective Mistake Finder',
  },
  cards: {
    label: '5. Cards',
    badge: 'badge_flashcards',
    barIcon: '🪪',
    barTitle: '5AP Passport & Paragraph',
    barAr: 'استوديو البطاقة والفقرة',
    src: '/games/writing-cards.html',
    iframeTitle: '5AP Passport and Paragraph Studio',
  },
  dictation: {
    label: '6. Dictation',
    badge: 'badge_dictation',
    barIcon: '📻',
    barTitle: 'Radio Dictation Booth',
    barAr: 'استوديو الإملاء الإذاعي',
    src: '/games/writing-dictation.html',
    iframeTitle: 'Radio Dictation Booth Studio',
  },
};

export const WritingLab5AP: React.FC = () => {
  const [tab, setTab] = useState<WTab>('reorder');
  const [embedFullscreen, setEmbedFullscreen] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>(loadWritingProgress);
  const [companion] = useCompanion();
  const [seedWho, setSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: WRITING_TAB_INTROS.reorder[companion].en,
    ar: WRITING_TAB_INTROS.reorder[companion].ar,
  });

  const activeApp = WRITING_APPS[tab];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && embedFullscreen) setEmbedFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedFullscreen]);

  useEffect(() => {
    const pair = WRITING_TAB_INTROS[tab];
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
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-companion', who: companion === 'boy' ? 0 : 1 },
      window.location.origin
    );
  }, [companion, tab]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'douloud-writing-progress' && typeof e.data.key === 'string') {
        const key = e.data.key;
        setProgress((prev) => {
          if ((prev[key] || 0) >= 3) return prev;
          const next = { ...prev, [key]: 3 };
          saveWritingProgress(next);
          return next;
        });
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const presentWritingSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = WRITING_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  return (
    <section className="scr wlab-scr" aria-label="Writing Lab 5AP">
      <div className="top wlab-top">
        <div className="pronun-mode-bar wlab-tabs" role="tablist" aria-label="Writing tasks">
          {(['reorder', 'punctuation', 'separate', 'mistakes', 'cards', 'dictation'] as WTab[]).map((tId) => {
            const app = WRITING_APPS[tId];
            return (
              <button
                key={tId}
                type="button"
                role="tab"
                aria-selected={tab === tId}
                className={`pronun-mode-btn${tab === tId ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setSeedWho(companion === 'boy' ? 0 : 1);
                  setTab(tId);
                }}
              >
                <img src={`/assets/icons/${app.badge}.png?v=5`} alt="" className="tab-badge-ico" draggable={false} />
                <span>{app.label}</span>
              </button>
            );
          })}
        </div>

        <span className="practice-done-chip">⭐ {Object.keys(progress).length}</span>
      </div>

      <div className="panel wlab-panel embed-panel">
        <div className="sit5-embed-body">
          <div className={`museum-embed-shell${embedFullscreen ? ' fullscreen' : ''}`}>
            <div className="museum-embed-bar">
              <span className="museum-embed-title">
                {activeApp.barIcon} {activeApp.barTitle} · <span className="ar">{activeApp.barAr}</span>
              </span>
              <button
                type="button"
                className="museum-fs-btn"
                onClick={() => {
                  sfx.tap();
                  setEmbedFullscreen((prev) => !prev);
                }}
              >
                {embedFullscreen ? '← Back to Writing Lab' : '⛶ Fullscreen'}
              </button>
            </div>
            <iframe
              key={tab}
              ref={iframeRef}
              src={`${activeApp.src}?who=${seedWho}&v=1`}
              title={activeApp.iframeTitle}
              className="museum-embed-frame"
              allow="autoplay; fullscreen"
            />
          </div>
        </div>

        <div className="wlab-footer-guide">
          <MascotGuideBar
            speaker={activeSpeaker}
            mood={mascotMood}
            en={feedback.en}
            ar={feedback.ar}
            reactionKey={mascotSeq}
            onTapGirl={() => presentWritingSpeaker('girl')}
            onTapBoy={() => presentWritingSpeaker('boy')}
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
