import React, { useEffect, useRef, useState } from 'react';
import { SITUATION_MODE_INTROS, SpeakerId } from '../data/activityIntros';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadSituationsProgress, saveSituationsProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { MascotGuideBar } from './MascotGuideBar';

type SitMode = 'scenes' | 'stories';

const SITUATION_APPS: Record<
  SitMode,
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
  scenes: {
    label: '9 Picture Scenes',
    badge: 'badge_flashcards',
    barIcon: '🖼️',
    barTitle: '9 Picture Scenes',
    barAr: '9 مشاهد مصوّرة',
    src: '/games/picture-scenes.html',
    iframeTitle: '9 Illustrated Picture Scenes Activity',
  },
  stories: {
    label: '3 Picture Stories',
    badge: 'badge_storytime',
    barIcon: '📖',
    barTitle: '3 Picture Stories',
    barAr: '3 قصص مصوّرة',
    src: '/games/picture-stories.html',
    iframeTitle: '3 Illustrated Picture Stories Comic Theatre',
  },
};

export const DescribeSituation5AP: React.FC = () => {
  const [mode, setMode] = useState<SitMode>('scenes');
  const [embedFullscreen, setEmbedFullscreen] = useState(false);
  const [companion] = useCompanion();
  const [seedWho, setSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [progress, setProgress] = useState<Record<string, number>>(loadSituationsProgress);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: SITUATION_MODE_INTROS.scenes[companion].en,
    ar: SITUATION_MODE_INTROS.scenes[companion].ar,
  });

  const activeApp = SITUATION_APPS[mode];

  const markDone = (key: string) => {
    setProgress((prev) => {
      if ((prev[key] || 0) >= 3) return prev;
      const next = { ...prev, [key]: 3 };
      saveSituationsProgress(next);
      return next;
    });
  };

  useEffect(() => {
    const pair = SITUATION_MODE_INTROS[mode];
    const line = pair[companion];
    setActiveSpeaker(companion);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    setEmbedFullscreen(false);
    stopSpeaking();
    return undefined;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-companion', who: companion === 'boy' ? 0 : 1 },
      window.location.origin
    );
  }, [companion, mode]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'douloud-situation-won' && typeof e.data.key === 'string') {
        markDone(e.data.key);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const presentSituationSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = SITUATION_MODE_INTROS[mode][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  return (
    <section className="scr sit5-scr" aria-label="Describe a Situation">
      <div className="top sit5-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Situation mode">
          {(['scenes', 'stories'] as SitMode[]).map((id) => {
            const app = SITUATION_APPS[id];
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                className={`pronun-mode-btn${mode === id ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setSeedWho(companion === 'boy' ? 0 : 1);
                  setMode(id);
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

      <div className="panel sit5-panel">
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
                {embedFullscreen ? '← Back to Situations' : '⛶ Fullscreen'}
              </button>
            </div>
            <iframe
              key={mode}
              ref={iframeRef}
              src={`${activeApp.src}?who=${seedWho}&v=1`}
              title={activeApp.iframeTitle}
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
            onTapGirl={() => presentSituationSpeaker('girl')}
            onTapBoy={() => presentSituationSpeaker('boy')}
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
