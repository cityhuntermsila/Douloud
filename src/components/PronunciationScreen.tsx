import React, { useEffect, useRef, useState } from 'react';
import { PRONUN_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadPronunciationProgress, savePronunciationProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { MascotGuideBar } from './MascotGuideBar';

type PronunTab = 'sounds' | 'classify' | 'intonation';

const PRONUN_APPS: Record<
  PronunTab,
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
  sounds: {
    label: 'Target Sounds',
    badge: 'badge_listening',
    barIcon: '🏝️',
    barTitle: 'Target Sounds Studio',
    barAr: 'استوديو الأصوات المستهدفة',
    src: '/games/pronun-sounds.html',
    iframeTitle: 'Target Sounds Illustrated Studio',
  },
  classify: {
    label: 'Classify Sounds',
    badge: 'badge_spelling',
    barIcon: '🗂️',
    barTitle: 'Sound Sorter Arcade',
    barAr: 'لعبة تصنيف الأصوات',
    src: '/games/pronun-classify.html',
    iframeTitle: 'Sound Sorter Arcade Game',
  },
  intonation: {
    label: 'Intonation',
    badge: 'badge_song_rhymes',
    barIcon: '🎢',
    barTitle: 'Intonation Rollercoaster',
    barAr: 'أفعوانية النغمة والتنغيم',
    src: '/games/pronun-intonation.html',
    iframeTitle: 'Intonation Melody Rollercoaster Activity',
  },
};

export const PronunciationScreen: React.FC = () => {
  const [tab, setTab] = useState<PronunTab>('sounds');
  const [embedFullscreen, setEmbedFullscreen] = useState(false);
  const [companion] = useCompanion();
  const [seedWho, setSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [mastered, setMastered] = useState<Record<string, boolean>>(loadPronunciationProgress);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: PRONUN_TAB_INTROS.sounds[companion].en,
    ar: PRONUN_TAB_INTROS.sounds[companion].ar,
  });

  const activeApp = PRONUN_APPS[tab];

  const markWord = (key: string) => {
    setMastered((prev) => {
      if (prev[key]) return prev;
      const next = { ...prev, [key]: true };
      savePronunciationProgress(next);
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && embedFullscreen) setEmbedFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedFullscreen]);

  useEffect(() => {
    const pair = PRONUN_TAB_INTROS[tab];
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
      if (e.data?.type === 'douloud-pronun-progress' && typeof e.data.key === 'string') {
        markWord(e.data.key);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const presentPronunSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = PRONUN_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  return (
    <section className="scr pronun-scr pronun5-scr" aria-label="Pronunciation 5AP">
      <div className="pronun-backdrop" aria-hidden="true">
        <div className="pronun-sun" />
        <div className="pronun-hills" />
      </div>

      <div className="top pronun-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Pronunciation activities">
          {(['sounds', 'classify', 'intonation'] as PronunTab[]).map((id) => {
            const app = PRONUN_APPS[id];
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`pronun-mode-btn${tab === id ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setSeedWho(companion === 'boy' ? 0 : 1);
                  setTab(id);
                }}
              >
                <img src={`/assets/icons/${app.badge}.png?v=5`} alt="" className="tab-badge-ico" draggable={false} />
                <span>{app.label}</span>
              </button>
            );
          })}
        </div>

        <span className="practice-done-chip">⭐ {Object.keys(mastered).length}</span>
      </div>

      <div className="panel pronun5-panel embed-panel">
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
                {embedFullscreen ? '← Back to Pronunciation' : '⛶ Fullscreen'}
              </button>
            </div>
            <iframe
              key={tab}
              ref={iframeRef}
              src={`${activeApp.src}?who=${seedWho}&v=1`}
              title={activeApp.iframeTitle}
              className="museum-embed-frame"
              allow="autoplay; fullscreen; microphone"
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
            onTapGirl={() => presentPronunSpeaker('girl')}
            onTapBoy={() => presentPronunSpeaker('boy')}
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
