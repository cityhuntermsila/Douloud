import React, { useEffect, useRef, useState } from 'react';
import { PRACTICE_STEP_INTROS, SpeakerId } from '../data/activityIntros';
import { PRACTICE_5AP } from '../data/workbook5ap';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadPracticeProgress, savePracticeProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { MascotGuideBar } from './MascotGuideBar';

export interface PracticeScreenProps {
  initialUnitIndex?: number;
}

type StepId = 'reading' | 'gaps' | 'choose' | 'match';

const STEPS: Array<{
  id: StepId;
  num: number;
  title: string;
  ar: string;
  badge: string;
  barIcon: string;
  barTitle: string;
  src: string;
  iframeTitle: string;
}> = [
  {
    id: 'reading',
    num: 1,
    title: 'Reading T/F',
    ar: 'اقرأ وصحّح',
    badge: 'badge_reading_corner',
    barIcon: '📖',
    barTitle: 'Story Corner & T/F',
    src: '/games/practice-reading.html',
    iframeTitle: 'Reading True or False Detective Studio',
  },
  {
    id: 'gaps',
    num: 2,
    title: 'Fill Gaps',
    ar: 'املأ الفراغات',
    badge: 'badge_homework',
    barIcon: '🧩',
    barTitle: 'Word Builder Workshop',
    src: '/games/practice-gaps.html',
    iframeTitle: 'Fill the Gaps Interactive Workshop',
  },
  {
    id: 'choose',
    num: 3,
    title: 'Choose',
    ar: 'اختر الإجابة',
    badge: 'badge_quiz_time',
    barIcon: '🎯',
    barTitle: 'Quiz Show Spotlight',
    src: '/games/practice-choose.html',
    iframeTitle: 'Multiple Choice Quiz Show Studio',
  },
  {
    id: 'match',
    num: 4,
    title: 'Match Pairs',
    ar: 'صِل الأزواج',
    badge: 'badge_vocabulary_match',
    barIcon: '🔗',
    barTitle: 'Pair Connector Arcade',
    src: '/games/practice-match.html',
    iframeTitle: 'Pair Connector Matching Arcade',
  },
];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({ initialUnitIndex = 0 }) => {
  const safeInit = initialUnitIndex >= 0 && initialUnitIndex < PRACTICE_5AP.length ? initialUnitIndex : 0;
  const [lessonIdx, setLessonIdx] = useState(safeInit);
  const [stepIdx, setStepIdx] = useState(0);
  const [embedFullscreen, setEmbedFullscreen] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>(loadPracticeProgress);
  const [companion] = useCompanion();
  const [seedWho, setSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: PRACTICE_STEP_INTROS.reading[companion].en,
    ar: PRACTICE_STEP_INTROS.reading[companion].ar,
  });

  const pack = PRACTICE_5AP[lessonIdx] || PRACTICE_5AP[0];
  const activeStep = STEPS[stepIdx];

  useEffect(() => {
    setLessonIdx(initialUnitIndex >= 0 && initialUnitIndex < PRACTICE_5AP.length ? initialUnitIndex : 0);
  }, [initialUnitIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && embedFullscreen) setEmbedFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedFullscreen]);

  useEffect(() => {
    const pair = PRACTICE_STEP_INTROS[activeStep.id];
    const line = pair[companion];
    setActiveSpeaker(companion);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    setEmbedFullscreen(false);
    stopSpeaking();
    return undefined;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStep.id]);

  // Forward live companion & lesson switches into the active studio iframe
  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-companion', who: companion === 'boy' ? 0 : 1 },
      window.location.origin
    );
  }, [companion, stepIdx]);

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-practice-lesson', lessonIdx },
      window.location.origin
    );
  }, [lessonIdx, stepIdx]);

  // Listen for progress & navigation events from the embedded studios
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'douloud-practice-progress') {
        const lIdx = Number(e.data.lessonIdx);
        const sId = String(e.data.stepId || '');
        const stars = Math.max(1, Math.min(3, Number(e.data.stars || 3)));
        if (!Number.isNaN(lIdx) && sId) {
          const key = `${lIdx}:${sId}`;
          setProgress((prev) => {
            if ((prev[key] || 0) >= stars) return prev;
            const next = { ...prev, [key]: stars };
            savePracticeProgress(next);
            return next;
          });
        }
      } else if (e.data?.type === 'douloud-practice-nav') {
        if (e.data.action === 'next-step') {
          setStepIdx((i) => (i + 1 < STEPS.length ? i + 1 : 0));
        } else if (e.data.action === 'next-lesson') {
          setLessonIdx((i) => (i + 1) % PRACTICE_5AP.length);
          setStepIdx(0);
        }
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const presentStepSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = PRACTICE_STEP_INTROS[activeStep.id][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const completedCount = STEPS.filter((s) => (progress[`${lessonIdx}:${s.id}`] || 0) > 0).length;

  return (
    <section className="scr practice-scr" aria-label="Practice 5AP">
      <div className="top practice-top">
        <div className="practice-bar-row">
          <div className="practice-header-row">
            <span className="sign" style={{ fontSize: 'clamp(16px, 2.2vw, 20px)', padding: '2px 14px' }}>
              Practice · 5AP
            </span>
            <span className="fair-caption tabular-nums" style={{ fontSize: 12.5, padding: '2px 10px' }}>
              ✓ {completedCount}/4
            </span>
          </div>

          <div className="practice-units" role="tablist" aria-label="Choose a 5AP lesson">
            {PRACTICE_5AP.map((p, idx) => (
              <button
                key={p.lessonNum}
                type="button"
                role="tab"
                aria-selected={idx === lessonIdx}
                className={`practice-unit-pill${idx === lessonIdx ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setLessonIdx(idx);
                }}
              >
                <span>L{p.lessonNum} · {p.title.split(':')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="practice-stepper" role="tablist" aria-label="Practice tasks">
          {STEPS.map((st, idx) => {
            const stars = progress[`${lessonIdx}:${st.id}`] || 0;
            const isCur = idx === stepIdx;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={isCur}
                className={`practice-step-btn${isCur ? ' cur' : ''}${stars > 0 ? ' done' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setSeedWho(companion === 'boy' ? 0 : 1);
                  setStepIdx(idx);
                }}
              >
                <span className="practice-step-num">
                  <img
                    src={`/assets/icons/${st.badge}.png?v=5`}
                    alt=""
                    className="tab-badge-ico"
                    draggable={false}
                  />
                </span>
                <span className="practice-step-text">
                  <b>{st.title}</b>
                  <small className="ar">{st.ar}</small>
                </span>
                {stars > 0 && <span className="practice-step-stars">{'★'.repeat(stars)}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel practice-panel prac5-panel embed-panel">
        <div className="sit5-embed-body">
          <div className={`museum-embed-shell${embedFullscreen ? ' fullscreen' : ''}`}>
            <div className="museum-embed-bar">
              <span className="museum-embed-title">
                {activeStep.barIcon} L{pack.lessonNum} · {activeStep.barTitle} · <span className="ar">{activeStep.ar}</span>
              </span>
              <button
                type="button"
                className="museum-fs-btn"
                onClick={() => {
                  sfx.tap();
                  setEmbedFullscreen((prev) => !prev);
                }}
              >
                {embedFullscreen ? '← Back to Practice' : '⛶ Fullscreen'}
              </button>
            </div>
            <iframe
              key={activeStep.id}
              ref={iframeRef}
              src={`${activeStep.src}?who=${seedWho}&lesson=${lessonIdx}&v=1`}
              title={activeStep.iframeTitle}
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
            onTapGirl={() => presentStepSpeaker('girl')}
            onTapBoy={() => presentStepSpeaker('boy')}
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
