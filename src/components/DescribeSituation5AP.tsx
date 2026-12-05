import React, { useEffect, useMemo, useState } from 'react';
import { SITUATION_MODE_INTROS, SpeakerId } from '../data/activityIntros';
import { shuffle } from '../data/curriculum';
import { SCENES_5AP, STORIES_5AP } from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadSituationsProgress, saveSituationsProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

type SitMode = 'scenes' | 'stories';
type SceneStep = 'questions' | 'order' | 'describe';

export const DescribeSituation5AP: React.FC = () => {
  const [mode, setMode] = useState<SitMode>('scenes');
  const [sceneIdx, setSceneIdx] = useState(0);
  const [sceneStep, setSceneStep] = useState<SceneStep>('questions');
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});
  const [qWrong, setQWrong] = useState<string | null>(null);

  const [orderSubIdx, setOrderSubIdx] = useState(0);
  const [pickedOrderIds, setPickedOrderIds] = useState<number[]>([]);
  const [orderOk, setOrderOk] = useState(false);

  const [userDesc, setUserDesc] = useState('');
  const [showModel, setShowModel] = useState(false);

  // Story mode
  const [storyIdx, setStoryIdx] = useState(0);
  const [storyTfAns, setStoryTfAns] = useState<Record<number, boolean>>({});
  const [storyTfWrong, setStoryTfWrong] = useState<number | null>(null);
  const [orderPanelIdx, setOrderPanelIdx] = useState(0);
  const [showStoryOrder, setShowStoryOrder] = useState(false);

  const [progress, setProgress] = useState<Record<string, number>>(loadSituationsProgress);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>('girl');
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: SITUATION_MODE_INTROS.scenes.girl.en,
    ar: SITUATION_MODE_INTROS.scenes.girl.ar,
  });

  useEffect(() => {
    const pair = SITUATION_MODE_INTROS[mode];
    const def = pair.defaultSpeaker;
    const line = pair[def];
    setActiveSpeaker(def);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    const tid = window.setTimeout(() => {
      speak(line.en, 0.86, def);
    }, 150);
    return () => {
      window.clearTimeout(tid);
      stopSpeaking();
    };
  }, [mode]);

  const presentSituationSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = SITUATION_MODE_INTROS[mode][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const scene = SCENES_5AP[sceneIdx];
  const story = STORIES_5AP[storyIdx];
  const activeWo = scene.wordOrders[orderSubIdx] || scene.wordOrders[0];

  const shuffledStoryIdx = useMemo(() => {
    return shuffle([0, 1, 2, 3]);
  }, [storyIdx, showStoryOrder]);

  const markDone = (key: string) => {
    setProgress((prev) => {
      if ((prev[key] || 0) >= 3) return prev;
      const next = { ...prev, [key]: 3 };
      saveSituationsProgress(next);
      return next;
    });
  };

  const resetSceneState = (nextIdx: number) => {
    stopSpeaking();
    setSceneIdx(nextIdx);
    setSceneStep('questions');
    setQAnswers({});
    setQWrong(null);
    setOrderSubIdx(0);
    setPickedOrderIds([]);
    setOrderOk(false);
    setUserDesc('');
    setShowModel(false);
  };

  const handlePickSceneQ = (qIdx: number, opt: string, correct: string) => {
    if (qAnswers[qIdx]) return;
    if (opt === correct) {
      sfx.ok();
      speak(opt);
      const next = { ...qAnswers, [qIdx]: opt };
      setQAnswers(next);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      if (Object.keys(next).length >= scene.questions.length) {
        markDone(`scq:${scene.num}`);
      }
    } else {
      sfx.no();
      setQWrong(opt);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setQWrong(null), 450);
    }
  };

  const handlePickWoToken = (tokIdx: number) => {
    if (orderOk || pickedOrderIds.includes(tokIdx)) return;
    sfx.tap();
    setPickedOrderIds((prev) => [...prev, tokIdx]);
  };

  const checkWordOrder = () => {
    const built = pickedOrderIds
      .map((i) => activeWo.tokens[i])
      .join(' ')
      .replace(/\s+([.,?!])/g, '$1');
    if (built === activeWo.answer) {
      sfx.win();
      speak(activeWo.answer);
      setOrderOk(true);
      setMascotMood('celebrate');
      setMascotSeq((n) => n + 1);
      markDone(`scwo:${scene.num}:${orderSubIdx}`);
    } else {
      sfx.no();
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
    }
  };

  const handlePickStoryTf = (idx: number, val: boolean) => {
    if (storyTfAns[idx] !== undefined) return;
    const item = story.trueFalse[idx];
    if (val === item.answer) {
      sfx.ok();
      const next = { ...storyTfAns, [idx]: val };
      setStoryTfAns(next);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      if (Object.keys(next).length >= story.trueFalse.length) {
        sfx.win();
        markDone(`st:${story.num}`);
      }
    } else {
      sfx.no();
      setStoryTfWrong(idx);
      setMascotMood('encourage');
      window.setTimeout(() => setStoryTfWrong(null), 450);
    }
  };

  const handlePickStoryPanel = (idx: number) => {
    speak(story.panels[idx].en);
    if (idx === orderPanelIdx) {
      sfx.ok();
      const next = orderPanelIdx + 1;
      setOrderPanelIdx(next);
      setMascotMood(next >= 4 ? 'celebrate' : 'cheer');
      if (next >= 4) {
        sfx.win();
        markDone(`stord:${story.num}`);
      }
    } else {
      sfx.no();
      setMascotMood('encourage');
    }
  };

  return (
    <section className="scr sit5-scr" aria-label="Describe a Situation">
      <div className="top sit5-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Situation mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scenes'}
            className={`pronun-mode-btn${mode === 'scenes' ? ' cur' : ''}`}
            onClick={() => {
              sfx.tap();
              setMode('scenes');
            }}
          >
            🎈 9 Picture Scenes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'stories'}
            className={`pronun-mode-btn${mode === 'stories' ? ' cur' : ''}`}
            onClick={() => {
              sfx.tap();
              setMode('stories');
            }}
          >
            📚 3 Picture Stories
          </button>
        </div>

        {mode === 'scenes' ? (
          <div className="trace-ribbon sit5-ribbon" role="tablist" aria-label="Scenes 1 to 9">
            {SCENES_5AP.map((sc, idx) => (
              <button
                key={sc.num}
                type="button"
                role="tab"
                aria-selected={idx === sceneIdx}
                className={`trace-pill${idx === sceneIdx ? ' cur' : ''}${progress[`scq:${sc.num}`] ? ' done' : ''}`}
                onClick={() => {
                  sfx.tap();
                  resetSceneState(idx);
                }}
              >
                <span>S{sc.num}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="pronun-groups" role="tablist" aria-label="Stories 1 to 3">
            {STORIES_5AP.map((st, idx) => (
              <button
                key={st.num}
                type="button"
                role="tab"
                aria-selected={idx === storyIdx}
                className={`pronun-group-pill${idx === storyIdx ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setStoryIdx(idx);
                  setStoryTfAns({});
                  setOrderPanelIdx(0);
                  setShowStoryOrder(false);
                }}
              >
                <span>{st.num}. {st.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="panel sit5-panel">
        {mode === 'scenes' ? (
          <div className="sit5-scene-wrap">
            <div className="sit5-scene-head">
              <div>
                <b>Scene {scene.num} · {scene.title}</b>
                <small className="ar">{scene.ar}</small>
              </div>
              <div className="sit5-subtabs">
                {(
                  [
                    ['questions', 'a) Questions'],
                    ['order', 'b) Word Order'],
                    ['describe', 'c) Describe'],
                  ] as Array<[SceneStep, string]>
                ).map(([st, label]) => (
                  <button
                    key={st}
                    type="button"
                    className={`practice-unit-pill${sceneStep === st ? ' cur' : ''}`}
                    onClick={() => {
                      sfx.tap();
                      setSceneStep(st);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sit5-banner">{scene.banner}</div>

            <div className="sit5-keywords">
              <b>Words:</b>
              {scene.keyWords.map((w) => (
                <button key={w} type="button" onClick={() => speak(w)}>
                  🔊 {w}
                </button>
              ))}
            </div>

            {sceneStep === 'questions' && (
              <div className="sit5-q-list">
                {scene.questions.map((item, idx) => {
                  const ans = qAnswers[idx];
                  return (
                    <div key={idx} className="sit5-q-row">
                      <span><b>{idx + 1}.</b> {item.q}</span>
                      <div className="sit5-q-opts">
                        {item.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(ans)}
                            className={`prac5-tf-btn${ans === opt ? ' active' : ''}${qWrong === opt ? ' no' : ''}`}
                            onClick={() => handlePickSceneQ(idx, opt, item.answer)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {sceneStep === 'order' && activeWo && (
              <div className="sit5-wo-wrap">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {scene.wordOrders.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`practice-unit-pill${orderSubIdx === i ? ' cur' : ''}`}
                      onClick={() => {
                        setOrderSubIdx(i);
                        setPickedOrderIds([]);
                        setOrderOk(false);
                      }}
                    >
                      Sentence {i + 1}
                    </button>
                  ))}
                </div>

                <div className={`wlab-drop-zone${orderOk ? ' ok' : ''}`}>
                  {pickedOrderIds.length === 0 ? (
                    <span className="wlab-placeholder">Tap tokens below to build sentence {orderSubIdx + 1}...</span>
                  ) : (
                    pickedOrderIds.map((tid) => (
                      <button
                        key={tid}
                        type="button"
                        className="wlab-chip placed"
                        disabled={orderOk}
                        onClick={() => setPickedOrderIds((p) => p.filter((x) => x !== tid))}
                      >
                        {activeWo.tokens[tid]}
                      </button>
                    ))
                  )}
                </div>

                <div className="wlab-bank">
                  {activeWo.tokens.map((tok, i) => (
                    <button
                      key={i}
                      type="button"
                      className="wlab-chip bank"
                      disabled={orderOk || pickedOrderIds.includes(i)}
                      onClick={() => handlePickWoToken(i)}
                    >
                      {tok}
                    </button>
                  ))}
                </div>

                <div className="wlab-actions">
                  {!orderOk ? (
                    <button type="button" className="go" disabled={pickedOrderIds.length < activeWo.tokens.length} onClick={checkWordOrder}>
                      Check ✓
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="go"
                      onClick={() => {
                        if (orderSubIdx + 1 < scene.wordOrders.length) {
                          setOrderSubIdx(orderSubIdx + 1);
                          setPickedOrderIds([]);
                          setOrderOk(false);
                        } else {
                          setSceneStep('describe');
                        }
                      }}
                    >
                      {orderSubIdx + 1 < scene.wordOrders.length ? 'Sentence 2 →' : 'Describe Picture →'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {sceneStep === 'describe' && (
              <div className="sit5-desc-wrap">
                <textarea
                  className="wlab-input sit5-textarea"
                  value={userDesc}
                  onChange={(e) => setUserDesc(e.target.value)}
                  placeholder="Write 15 to 20 words describing this picture..."
                />
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="go alt"
                    style={{ minHeight: 36, fontSize: 14.5 }}
                    onClick={() => {
                      sfx.tap();
                      setShowModel((m) => !m);
                    }}
                  >
                    {showModel ? 'Hide Model' : '👁️ Show Model Answer'}
                  </button>
                  <button
                    type="button"
                    className="rb blue prac5-spk"
                    onClick={() => speak(scene.modelAnswer, 0.84)}
                    aria-label="Listen to model paragraph"
                  >
                    <SpeakerIcon size={18} waves={2} />
                  </button>
                </div>
                {showModel && <div className="sit5-model-box">{scene.modelAnswer}</div>}
              </div>
            )}
          </div>
        ) : (
          <div className="sit5-story-wrap">
            <div className="sit5-scene-head">
              <div>
                <b>Story {story.num} · {story.title}</b>
                <small className="ar">{story.ar}</small>
              </div>
              <button
                type="button"
                className="practice-unit-pill cur"
                onClick={() => {
                  sfx.tap();
                  setShowStoryOrder((v) => !v);
                  setOrderPanelIdx(0);
                }}
              >
                {showStoryOrder ? '📖 Back to Panels + T/F' : '🧩 Put Story in Order'}
              </button>
            </div>

            {!showStoryOrder ? (
              <>
                <div className="sit5-comic-grid">
                  {story.panels.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="sit5-comic-panel"
                      onClick={() => speak(p.en, 0.85)}
                    >
                      <span className="sit5-panel-num">{idx + 1}</span>
                      <span className="sit5-panel-ico">{p.icons}</span>
                      <p>{p.en}</p>
                    </button>
                  ))}
                </div>

                <div className="prac5-tf-list">
                  {story.trueFalse.map((item, idx) => {
                    const ans = storyTfAns[idx];
                    return (
                      <div key={idx} className={`prac5-tf-row${ans !== undefined ? ' ok' : ''}${storyTfWrong === idx ? ' no' : ''}`}>
                        <span><b>{idx + 1}.</b> {item.statement}</span>
                        <div className="prac5-tf-btns">
                          <button type="button" disabled={ans !== undefined} className={`prac5-tf-btn${ans === true ? ' active' : ''}`} onClick={() => handlePickStoryTf(idx, true)}>True</button>
                          <button type="button" disabled={ans !== undefined} className={`prac5-tf-btn${ans === false ? ' active' : ''}`} onClick={() => handlePickStoryTf(idx, false)}>False</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="sit5-story-order">
                <p style={{ margin: 0, fontWeight: 700, color: '#6b5430' }}>
                  Tap panels in story order ({orderPanelIdx} / 4):
                </p>
                <div className="sit5-comic-grid">
                  {shuffledStoryIdx.map((idx) => {
                    const placed = idx < orderPanelIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={placed}
                        className={`sit5-comic-panel${placed ? ' ok' : ''}`}
                        onClick={() => handlePickStoryPanel(idx)}
                      >
                        <span className="sit5-panel-ico">{story.panels[idx].icons}</span>
                        <p>{story.panels[idx].en}</p>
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
