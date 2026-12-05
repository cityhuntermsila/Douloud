import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PRACTICE_STEP_INTROS, SpeakerId } from '../data/activityIntros';
import { shuffle } from '../data/curriculum';
import { PRACTICE_5AP } from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadPracticeProgress, savePracticeProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { SpeakerIcon, StarIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

export interface PracticeScreenProps {
  initialUnitIndex?: number;
}

type StepId = 'reading' | 'gaps' | 'choose' | 'match';

const STEPS: Array<{ id: StepId; num: number; title: string; ar: string }> = [
  { id: 'reading', num: 1, title: 'Reading T/F', ar: 'اقرأ وصحّح' },
  { id: 'gaps', num: 2, title: 'Fill Gaps', ar: 'املأ الفراغات' },
  { id: 'choose', num: 3, title: 'Choose', ar: 'اختر الإجابة' },
  { id: 'match', num: 4, title: 'Match Pairs', ar: 'صِل الأزواج' },
];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({ initialUnitIndex = 0 }) => {
  const safeInit = initialUnitIndex >= 0 && initialUnitIndex < PRACTICE_5AP.length ? initialUnitIndex : 0;
  const [lessonIdx, setLessonIdx] = useState(safeInit);
  const [stepIdx, setStepIdx] = useState(0);
  const [runSeed, setRunSeed] = useState(0);
  const [progress, setProgress] = useState<Record<string, number>>(loadPracticeProgress);

  const [stepStars, setStepStars] = useState<number | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>('girl');
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: PRACTICE_STEP_INTROS.reading.girl.en,
    ar: PRACTICE_STEP_INTROS.reading.girl.ar,
  });

  // Task 1: Reading T/F
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [tfWrong, setTfWrong] = useState<number | null>(null);

  // Task 2: Fill Gaps
  const [activeGapIdx, setActiveGapIdx] = useState(0);
  const [filledGaps, setFilledGaps] = useState<Record<number, string>>({});
  const [gapWrong, setGapWrong] = useState(false);

  // Task 3: Choose MCQ
  const [chooseIdx, setChooseIdx] = useState(0);
  const [choosePicked, setChoosePicked] = useState<string | null>(null);
  const [chooseWrong, setChooseWrong] = useState<string | null>(null);

  // Task 4: Match Pairs
  const [matchLeftIdx, setMatchLeftIdx] = useState<number | null>(null);
  const [matchRightIdx, setMatchRightIdx] = useState<number | null>(null);
  const [matchedKeys, setMatchedKeys] = useState<Set<string>>(() => new Set());
  const [matchWrong, setMatchWrong] = useState(false);

  const errorsRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const pack = PRACTICE_5AP[lessonIdx] || PRACTICE_5AP[0];
  const activeStep = STEPS[stepIdx];
  const progressKey = `${lessonIdx}:${activeStep.id}`;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const matchData = useMemo(() => {
    const pairs = pack.match;
    return {
      lefts: pairs,
      rights: shuffle(pairs),
    };
  }, [pack, runSeed]);

  useEffect(() => {
    setLessonIdx(initialUnitIndex >= 0 && initialUnitIndex < PRACTICE_5AP.length ? initialUnitIndex : 0);
  }, [initialUnitIndex]);

  useEffect(() => {
    clearTimers();
    stopSpeaking();
    errorsRef.current = 0;
    setStepStars(null);

    setTfAnswers({});
    setTfWrong(null);

    setActiveGapIdx(0);
    setFilledGaps({});
    setGapWrong(false);

    setChooseIdx(0);
    setChoosePicked(null);
    setChooseWrong(null);

    setMatchLeftIdx(null);
    setMatchRightIdx(null);
    setMatchedKeys(new Set());
    setMatchWrong(false);

    const pair = PRACTICE_STEP_INTROS[activeStep.id];
    const def = pair.defaultSpeaker;
    const line = pair[def];
    setActiveSpeaker(def);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    schedule(() => {
      speak(line.en, 0.86, def);
    }, 150);
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, [lessonIdx, stepIdx, runSeed, activeStep.id, clearTimers, schedule]);

  const presentStepSpeaker = (who: SpeakerId) => {
    clearTimers();
    sfx.greet();
    const line = PRACTICE_STEP_INTROS[activeStep.id][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const finishStep = useCallback(() => {
    const errs = errorsRef.current;
    const stars = errs === 0 ? 3 : errs <= 2 ? 2 : 1;
    setStepStars(stars);
    setMascotMood('celebrate');
    setMascotSeq((n) => n + 1);
    sfx.win();
    setProgress((prev) => {
      if ((prev[progressKey] || 0) >= stars) return prev;
      const next = { ...prev, [progressKey]: stars };
      savePracticeProgress(next);
      return next;
    });
    setFeedback({
      en: `Lesson ${pack.lessonNum} · ${activeStep.title} complete (${stars}/3 stars)!`,
      ar: `أنهيت التمرين بنجاح (${stars}/3 نجوم)!`,
    });
  }, [activeStep.title, pack.lessonNum, progressKey]);

  // Task 1: Reading T/F
  const handlePickTF = (idx: number, val: boolean) => {
    if (stepStars !== null || tfAnswers[idx] !== undefined) return;
    const item = pack.reading.trueFalse[idx];
    if (val === item.answer) {
      sfx.ok();
      speak(val ? 'True' : 'False');
      const next = { ...tfAnswers, [idx]: val };
      setTfAnswers(next);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      if (Object.keys(next).length >= pack.reading.trueFalse.length) {
        schedule(finishStep, 700);
      }
    } else {
      errorsRef.current += 1;
      sfx.no();
      setTfWrong(idx);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      setFeedback({ en: 'Read the text again carefully!', ar: 'اقرأ النص مجدداً بتركيز!' });
      schedule(() => setTfWrong(null), 500);
    }
  };

  // Task 2: Fill Gaps
  const handlePickGapWord = (word: string) => {
    if (stepStars !== null) return;
    const targetItem = pack.fillGaps.items[activeGapIdx];
    if (!targetItem) return;
    if (word === targetItem.answer) {
      sfx.ok();
      speak(word);
      const next = { ...filledGaps, [activeGapIdx]: word };
      setFilledGaps(next);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      const nextEmpty = pack.fillGaps.items.findIndex((_, idx) => idx > activeGapIdx && !next[idx]);
      const anyEmpty = nextEmpty !== -1 ? nextEmpty : pack.fillGaps.items.findIndex((_, idx) => !next[idx]);
      if (anyEmpty !== -1) {
        setActiveGapIdx(anyEmpty);
      } else {
        schedule(finishStep, 800);
      }
    } else {
      errorsRef.current += 1;
      sfx.no();
      setGapWrong(true);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      setFeedback({ en: `Not "${word}" — try another word for gap ${activeGapIdx + 1}!`, ar: 'جرّب كلمة أخرى مناسبة!' });
      schedule(() => setGapWrong(false), 450);
    }
  };

  // Task 3: Choose
  const currentChoose = pack.choose[chooseIdx] || pack.choose[0];
  const handlePickChoose = (opt: string) => {
    if (stepStars !== null || choosePicked !== null || !currentChoose) return;
    if (opt === currentChoose.answer) {
      sfx.ok();
      speak(opt);
      setChoosePicked(opt);
      setChooseWrong(null);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      schedule(() => {
        if (chooseIdx + 1 < pack.choose.length) {
          setChooseIdx((i) => i + 1);
          setChoosePicked(null);
        } else {
          finishStep();
        }
      }, 850);
    } else {
      errorsRef.current += 1;
      sfx.no();
      setChooseWrong(opt);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      schedule(() => setChooseWrong(null), 450);
    }
  };

  // Task 4: Match
  const resolveMatch = (lIdx: number, rIdx: number) => {
    const lItem = matchData.lefts[lIdx];
    const rItem = matchData.rights[rIdx];
    if (!lItem || !rItem) return;
    if (lItem.left === rItem.left && lItem.right === rItem.right) {
      sfx.ok();
      speak(lItem.right);
      const next = new Set(matchedKeys);
      next.add(lItem.left);
      setMatchedKeys(next);
      setMatchLeftIdx(null);
      setMatchRightIdx(null);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      if (next.size >= matchData.lefts.length) {
        schedule(finishStep, 750);
      }
    } else {
      errorsRef.current += 1;
      sfx.no();
      setMatchWrong(true);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      schedule(() => {
        setMatchWrong(false);
        setMatchLeftIdx(null);
        setMatchRightIdx(null);
      }, 450);
    }
  };

  const completedCount = STEPS.filter((s) => (progress[`${lessonIdx}:${s.id}`] || 0) > 0).length;
  const usedWords = new Set(Object.values(filledGaps));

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
                  setStepIdx(idx);
                }}
              >
                <span className="practice-step-num">{stars > 0 ? '✓' : st.num}</span>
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

      <div className="panel practice-panel prac5-panel">
        {stepStars !== null ? (
          <div className="practice-complete">
            <div style={{ display: 'flex', gap: 8 }}>
              {[0, 1, 2].map((k) => (
                <StarIcon key={k} on={k < stepStars} size={44} />
              ))}
            </div>
            <h2 style={{ margin: '2px 0', fontSize: 24, color: '#b83324' }}>
              {stepStars === 3 ? 'Excellent!' : stepStars === 2 ? 'Well done!' : 'Good job!'}
            </h2>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              {stepIdx < STEPS.length - 1 ? (
                <button
                  type="button"
                  className="go"
                  onClick={() => {
                    sfx.tap();
                    setStepIdx((i) => i + 1);
                  }}
                >
                  Next Task: {STEPS[stepIdx + 1].title} →
                </button>
              ) : (
                <button
                  type="button"
                  className="go"
                  onClick={() => {
                    sfx.tap();
                    setLessonIdx((i) => (i + 1) % PRACTICE_5AP.length);
                    setStepIdx(0);
                  }}
                >
                  Next Lesson →
                </button>
              )}
              <button
                type="button"
                className="go alt"
                onClick={() => {
                  sfx.tap();
                  setRunSeed((s) => s + 1);
                }}
              >
                Try again
              </button>
            </div>
          </div>
        ) : (
          <div className="prac5-body">
            {/* TASK 1: READING & T/F */}
            {activeStep.id === 'reading' && (
              <div className="prac5-read-wrap">
                <div className="prac5-read-box">
                  <div className="prac5-read-head">
                    <b>📖 {pack.reading.title}</b>
                    <button
                      type="button"
                      className="rb blue prac5-spk"
                      onClick={() => speak(pack.reading.text, 0.85)}
                      aria-label="Listen to reading passage"
                    >
                      <SpeakerIcon size={18} waves={2} />
                    </button>
                  </div>
                  <p>{pack.reading.text}</p>
                </div>

                <div className="prac5-tf-list">
                  {pack.reading.trueFalse.map((item, idx) => {
                    const solvedVal = tfAnswers[idx];
                    const solved = solvedVal !== undefined;
                    return (
                      <div key={idx} className={`prac5-tf-row${solved ? ' ok' : ''}${tfWrong === idx ? ' no' : ''}`}>
                        <span>
                          <b>{idx + 1}.</b> {item.statement}
                        </span>
                        <div className="prac5-tf-btns">
                          <button
                            type="button"
                            disabled={solved}
                            className={`prac5-tf-btn${solved && solvedVal ? ' active' : ''}`}
                            onClick={() => handlePickTF(idx, true)}
                          >
                            True
                          </button>
                          <button
                            type="button"
                            disabled={solved}
                            className={`prac5-tf-btn${solved && !solvedVal ? ' active' : ''}`}
                            onClick={() => handlePickTF(idx, false)}
                          >
                            False
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TASK 2: FILL GAPS */}
            {activeStep.id === 'gaps' && (
              <div className="prac5-gaps-wrap">
                <div className="prac5-wordbox">
                  {pack.fillGaps.wordBox.map((w) => {
                    const used = usedWords.has(w);
                    return (
                      <button
                        key={w}
                        type="button"
                        disabled={used}
                        className={`prac5-box-word${used ? ' used' : ''}`}
                        onClick={() => handlePickGapWord(w)}
                      >
                        {w}
                      </button>
                    );
                  })}
                </div>

                <div className={`prac5-gap-list${gapWrong ? ' shake' : ''}`}>
                  {pack.fillGaps.items.map((item, idx) => {
                    const filled = filledGaps[idx];
                    const isCur = idx === activeGapIdx && !filled;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`prac5-gap-row${isCur ? ' cur' : ''}${filled ? ' ok' : ''}`}
                        onClick={() => {
                          sfx.tap();
                          setActiveGapIdx(idx);
                        }}
                      >
                        <b>{idx + 1}.</b>
                        <span>
                          {item.sentence.replace(/\.{4,}/g, filled ? `[ ${filled} ]` : '_____')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TASK 3: CHOOSE */}
            {activeStep.id === 'choose' && currentChoose && (
              <div className="prac5-choose-wrap">
                <span className="spell-round tabular-nums">
                  Question {chooseIdx + 1} / {pack.choose.length}
                </span>
                <div className="prac5-choose-card">
                  <b>{chooseIdx + 1}. {currentChoose.prompt}</b>
                  <button
                    type="button"
                    className="rb blue prac5-spk"
                    onClick={() => speak(currentChoose.prompt.replace(/\.{3,}/g, 'blank'))}
                    aria-label="Listen"
                  >
                    <SpeakerIcon size={18} waves={1} />
                  </button>
                </div>
                <div className="prac5-choose-opts">
                  {currentChoose.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`opt prac5-opt${choosePicked === opt ? ' ok' : ''}${chooseWrong === opt ? ' no' : ''}`}
                      onClick={() => handlePickChoose(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TASK 4: MATCH PAIRS */}
            {activeStep.id === 'match' && (
              <div className="prac5-match-grid">
                <div className="prac5-match-col">
                  {matchData.lefts.map((pair, idx) => {
                    const done = matchedKeys.has(pair.left);
                    const sel = matchLeftIdx === idx;
                    return (
                      <button
                        key={`l-${idx}`}
                        type="button"
                        disabled={done}
                        className={`prac5-match-item${sel ? ' sel' : ''}${done ? ' ok' : ''}${sel && matchWrong ? ' no' : ''}`}
                        onClick={() => {
                          sfx.tap();
                          setMatchLeftIdx(idx);
                          if (matchRightIdx !== null) resolveMatch(idx, matchRightIdx);
                        }}
                      >
                        {pair.left}
                      </button>
                    );
                  })}
                </div>
                <div className="prac5-match-col">
                  {matchData.rights.map((pair, idx) => {
                    const done = matchedKeys.has(pair.left);
                    const sel = matchRightIdx === idx;
                    return (
                      <button
                        key={`r-${idx}`}
                        type="button"
                        disabled={done}
                        className={`prac5-match-item${sel ? ' sel' : ''}${done ? ' ok' : ''}${sel && matchWrong ? ' no' : ''}`}
                        onClick={() => {
                          sfx.tap();
                          setMatchRightIdx(idx);
                          if (matchLeftIdx !== null) resolveMatch(matchLeftIdx, idx);
                        }}
                      >
                        {pair.right}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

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
