import React, { useEffect, useMemo, useState } from 'react';
import { SpeakerId, WRITING_TAB_INTROS } from '../data/activityIntros';
import {
  CARDS_5AP,
  DICTATION_5AP,
  MISTAKES_5AP,
  PUNCTUATION_5AP,
  REORDER_5AP,
  SEPARATE_5AP,
  WRITING_CHECKLIST_5AP,
} from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadWritingProgress, saveWritingProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

type WTab = 'reorder' | 'punctuation' | 'separate' | 'mistakes' | 'cards' | 'dictation';

function normSpace(s: string): string {
  return s.trim().replace(/\s+/g, ' ');
}

export const WritingLab5AP: React.FC = () => {
  const [tab, setTab] = useState<WTab>('reorder');
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState<Record<string, number>>(loadWritingProgress);

  // Shared typed state
  const [typed, setTyped] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [solved, setSolved] = useState(false);

  // Reorder state
  const [pickedIds, setPickedIds] = useState<number[]>([]);

  // Card paragraph state
  const [cardDraft, setCardDraft] = useState('');
  const [checkedBoxes, setCheckedBoxes] = useState<Record<number, boolean>>({});

  // Slow speed for Dictation
  const [slowMode, setSlowMode] = useState(false);

  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>('girl');
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: WRITING_TAB_INTROS.reorder.girl.en,
    ar: WRITING_TAB_INTROS.reorder.girl.ar,
  });

  useEffect(() => {
    const pair = WRITING_TAB_INTROS[tab];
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
  }, [tab]);

  const presentWritingSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = WRITING_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const itemCount = useMemo(() => {
    switch (tab) {
      case 'reorder': return REORDER_5AP.length;
      case 'punctuation': return PUNCTUATION_5AP.length;
      case 'separate': return SEPARATE_5AP.length;
      case 'mistakes': return MISTAKES_5AP.length;
      case 'cards': return CARDS_5AP.length;
      case 'dictation': return DICTATION_5AP.length;
    }
  }, [tab]);

  const safeIdx = Math.min(idx, itemCount - 1);

  const switchItem = (nextTab: WTab, nextIdx: number) => {
    stopSpeaking();
    setTab(nextTab);
    setIdx(nextIdx);
    setTyped('');
    setShowHint(false);
    setSolved(false);
    setPickedIds([]);
    setCardDraft('');
    setMascotMood('thinking');
  };

  const markSolved = (key: string, sentenceToSpeak: string) => {
    setSolved(true);
    setMascotMood('celebrate');
    setMascotSeq((n) => n + 1);
    sfx.win();
    speak(sentenceToSpeak, slowMode ? 0.58 : 0.84);
    setProgress((prev) => {
      if ((prev[key] || 0) >= 3) return prev;
      const next = { ...prev, [key]: 3 };
      saveWritingProgress(next);
      return next;
    });
    setFeedback({ en: `Excellent! "${sentenceToSpeak}"`, ar: 'عمل رائع! إجابة صحيحة.' });
  };

  const handleCheckReorder = () => {
    const item = REORDER_5AP[safeIdx];
    const built = pickedIds
      .map((i) => item.tokens[i])
      .join(' ')
      .replace(/\s+([.,?!])/g, '$1');
    if (built === item.answer) {
      markSolved(`reo:${safeIdx}`, item.answer);
    } else {
      sfx.no();
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      setFeedback({ en: 'Check word order, capital letter, and punctuation!', ar: 'تحقق من ترتيب الكلمات وعلامة الترقيم!' });
    }
  };

  const handleCheckTyped = (e: React.FormEvent, expected: string, keyPrefix: string) => {
    e.preventDefault();
    if (solved) return;
    const clean = normSpace(typed);
    if (!clean) return;
    if (clean === expected) {
      markSolved(`${keyPrefix}:${safeIdx}`, expected);
    } else {
      sfx.no();
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      if (clean.toLowerCase() === expected.toLowerCase()) {
        setFeedback({ en: 'Check capital letters and punctuation!', ar: 'تحقق من الحروف الكبيرة والترقيم!' });
      } else {
        setFeedback({ en: 'Not quite — listen or tap Hint to compare!', ar: 'حاول مجدداً أو استمع إلى الجملة!' });
      }
    }
  };

  const currentReorder = REORDER_5AP[safeIdx];
  const currentPunc = PUNCTUATION_5AP[safeIdx];
  const currentSep = SEPARATE_5AP[safeIdx];
  const currentMistake = MISTAKES_5AP[safeIdx];
  const currentCard = CARDS_5AP[safeIdx];
  const currentDict = DICTATION_5AP[safeIdx];

  return (
    <section className="scr wlab-scr" aria-label="Writing Lab 5AP">
      <div className="top wlab-top">
        <div className="pronun-mode-bar wlab-tabs" role="tablist" aria-label="Writing tasks">
          {(
            [
              ['reorder', '1. Reorder'],
              ['punctuation', '2. Capitals & ? .'],
              ['separate', '3. Separate'],
              ['mistakes', '4. Mistakes'],
              ['cards', '5. Cards'],
              ['dictation', '6. Dictation'],
            ] as Array<[WTab, string]>
          ).map(([tId, label]) => (
            <button
              key={tId}
              type="button"
              role="tab"
              aria-selected={tab === tId}
              className={`pronun-mode-btn${tab === tId ? ' cur' : ''}`}
              onClick={() => {
                sfx.tap();
                switchItem(tId, 0);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="trace-ribbon wlab-ribbon" role="tablist" aria-label="Exercise number">
          {Array.from({ length: itemCount }, (_, i) => {
            const prefix = tab === 'reorder' ? 'reo' : tab === 'punctuation' ? 'pun' : tab === 'separate' ? 'sep' : tab === 'mistakes' ? 'err' : tab === 'cards' ? 'crd' : 'dic';
            const done = Boolean(progress[`${prefix}:${i}`]);
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === safeIdx}
                className={`trace-pill${i === safeIdx ? ' cur' : ''}${done ? ' done' : ''}`}
                onClick={() => {
                  sfx.tap();
                  switchItem(tab, i);
                }}
              >
                <span>{i + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel wlab-panel">
        <div className="wlab-body">
          {/* 1. REORDER */}
          {tab === 'reorder' && currentReorder && (
            <div className="wlab-order-area">
              <div className="wlab-subhead">
                <b>🧱 Reorder the words ({safeIdx + 1}/{REORDER_5AP.length})</b>
                <button type="button" className="rb blue prac5-spk" onClick={() => speak(currentReorder.answer)} aria-label="Listen">
                  <SpeakerIcon size={18} waves={1} />
                </button>
              </div>
              <div className={`wlab-drop-zone${solved ? ' ok' : ''}`}>
                {pickedIds.length === 0 ? (
                  <span className="wlab-placeholder">Tap the word tiles in order...</span>
                ) : (
                  pickedIds.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="wlab-chip placed"
                      disabled={solved}
                      onClick={() => setPickedIds((p) => p.filter((x) => x !== id))}
                    >
                      {currentReorder.tokens[id]}
                    </button>
                  ))
                )}
              </div>
              <div className="wlab-bank">
                {currentReorder.tokens.map((tok, i) => (
                  <button
                    key={i}
                    type="button"
                    className="wlab-chip bank"
                    disabled={solved || pickedIds.includes(i)}
                    onClick={() => {
                      sfx.tap();
                      setPickedIds((p) => [...p, i]);
                    }}
                  >
                    {tok}
                  </button>
                ))}
              </div>
              <div className="wlab-actions">
                {!solved ? (
                  <>
                    <button type="button" className="go" disabled={pickedIds.length < currentReorder.tokens.length} onClick={handleCheckReorder}>Check ✓</button>
                    <button type="button" className="go alt" onClick={() => setPickedIds([])}>Reset ↺</button>
                  </>
                ) : (
                  <button type="button" className="go" onClick={() => switchItem('reorder', (safeIdx + 1) % REORDER_5AP.length)}>Next →</button>
                )}
              </div>
            </div>
          )}

          {/* 2. PUNCTUATION & CAPITALS */}
          {tab === 'punctuation' && currentPunc && (
            <form className="wlab-dict-area" onSubmit={(e) => handleCheckTyped(e, currentPunc.answer, 'pun')}>
              <div className="wlab-subhead">
                <b>❓ Fix capital letters &amp; punctuation ({safeIdx + 1}/{PUNCTUATION_5AP.length}):</b>
                <button type="button" className="wlab-peek-btn" onClick={() => setShowHint((h) => !h)}>
                  {showHint ? 'Hide answer' : '👀 Hint'}
                </button>
              </div>
              <div className="wlab-prompt-box">{currentPunc.raw}</div>
              {showHint && <div className="wlab-peek-box">{currentPunc.answer}</div>}
              <input
                type="text"
                className={`wlab-input${solved ? ' ok' : ''}`}
                value={typed}
                disabled={solved}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Type with capitals and . or ? ..."
                spellCheck={false}
              />
              <div className="wlab-actions">
                {!solved ? (
                  <button type="submit" className="go" disabled={!typed.trim()}>Check ✓</button>
                ) : (
                  <button type="button" className="go" onClick={() => switchItem('punctuation', (safeIdx + 1) % PUNCTUATION_5AP.length)}>Next →</button>
                )}
              </div>
            </form>
          )}

          {/* 3. SEPARATE WORDS */}
          {tab === 'separate' && currentSep && (
            <form className="wlab-dict-area" onSubmit={(e) => handleCheckTyped(e, currentSep.answer, 'sep')}>
              <div className="wlab-subhead">
                <b>✂️ Separate the joined words ({safeIdx + 1}/{SEPARATE_5AP.length}):</b>
                <button type="button" className="wlab-peek-btn" onClick={() => setShowHint((h) => !h)}>
                  {showHint ? 'Hide answer' : '👀 Hint'}
                </button>
              </div>
              <div className="wlab-prompt-box">{currentSep.glued}</div>
              {showHint && <div className="wlab-peek-box">{currentSep.answer}</div>}
              <input
                type="text"
                className={`wlab-input${solved ? ' ok' : ''}`}
                value={typed}
                disabled={solved}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Write the sentence with spaces..."
                spellCheck={false}
              />
              <div className="wlab-actions">
                {!solved ? (
                  <button type="submit" className="go" disabled={!typed.trim()}>Check ✓</button>
                ) : (
                  <button type="button" className="go" onClick={() => switchItem('separate', (safeIdx + 1) % SEPARATE_5AP.length)}>Next →</button>
                )}
              </div>
            </form>
          )}

          {/* 4. CORRECT MISTAKES */}
          {tab === 'mistakes' && currentMistake && (
            <form className="wlab-dict-area" onSubmit={(e) => handleCheckTyped(e, currentMistake.answer, 'err')}>
              <div className="wlab-subhead">
                <b>🔍 Find and correct the mistake ({safeIdx + 1}/{MISTAKES_5AP.length}):</b>
                <button type="button" className="wlab-peek-btn" onClick={() => setShowHint((h) => !h)}>
                  {showHint ? 'Hide answer' : '👀 Hint'}
                </button>
              </div>
              <div className="wlab-prompt-box wrong">{currentMistake.wrong}</div>
              {showHint && <div className="wlab-peek-box">{currentMistake.answer}</div>}
              <input
                type="text"
                className={`wlab-input${solved ? ' ok' : ''}`}
                value={typed}
                disabled={solved}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Write the corrected sentence..."
                spellCheck={false}
              />
              <div className="wlab-actions">
                {!solved ? (
                  <button type="submit" className="go" disabled={!typed.trim()}>Check ✓</button>
                ) : (
                  <button type="button" className="go" onClick={() => switchItem('mistakes', (safeIdx + 1) % MISTAKES_5AP.length)}>Next →</button>
                )}
              </div>
            </form>
          )}

          {/* 5. WRITE PARAGRAPH FROM CARD */}
          {tab === 'cards' && currentCard && (
            <div className="wlab-card-wrap">
              <div className="wlab-card-left">
                <b>🪪 {currentCard.title}</b>
                <div className="wlab-card-table">
                  {currentCard.fields.map((f) => (
                    <div key={f.label} className="wlab-card-row">
                      <span>{f.label}</span>
                      <b>{f.value}</b>
                    </div>
                  ))}
                </div>
                <div className="wlab-checklist">
                  <b>✅ Check your writing:</b>
                  {WRITING_CHECKLIST_5AP.map((c, ci) => (
                    <label key={ci}>
                      <input
                        type="checkbox"
                        checked={Boolean(checkedBoxes[ci])}
                        onChange={() => setCheckedBoxes((p) => ({ ...p, [ci]: !p[ci] }))}
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="wlab-card-right">
                <p className="wlab-tpl">{currentCard.template}</p>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#6b5430' }}>{currentCard.goalPrompt}</span>
                <textarea
                  className="wlab-input sit5-textarea"
                  value={cardDraft}
                  onChange={(e) => setCardDraft(e.target.value)}
                  placeholder="Write your completed paragraph here..."
                />
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button type="button" className="wlab-peek-btn" onClick={() => setShowHint((h) => !h)}>
                    {showHint ? 'Hide Model' : '👁️ Model Answer'}
                  </button>
                  <button type="button" className="rb blue prac5-spk" onClick={() => speak(currentCard.modelAnswer)} aria-label="Listen">
                    <SpeakerIcon size={18} waves={2} />
                  </button>
                </div>
                {showHint && <div className="wlab-peek-box">{currentCard.modelAnswer}</div>}
              </div>
            </div>
          )}

          {/* 6. DICTATION */}
          {tab === 'dictation' && currentDict && (
            <form className="wlab-dict-area" onSubmit={(e) => handleCheckTyped(e, currentDict, 'dic')}>
              <div className="wlab-subhead">
                <b>🎧 Dictation · Sentence {safeIdx + 1} / {DICTATION_5AP.length}</b>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button type="button" className="rb blue prac5-spk" onClick={() => speak(currentDict, slowMode ? 0.56 : 0.84)} aria-label="Listen">
                    <SpeakerIcon size={18} waves={2} />
                  </button>
                  <button
                    type="button"
                    className={`pronun-speed-btn${slowMode ? ' slow' : ''}`}
                    onClick={() => setSlowMode((s) => !s)}
                  >
                    {slowMode ? '🐢 Slow' : '🐇 Normal'}
                  </button>
                  <button type="button" className="wlab-peek-btn" onClick={() => setShowHint((h) => !h)}>
                    {showHint ? 'Hide' : '👀 Hint'}
                  </button>
                </div>
              </div>
              {showHint && <div className="wlab-peek-box">{currentDict}</div>}
              <input
                type="text"
                className={`wlab-input${solved ? ' ok' : ''}`}
                value={typed}
                disabled={solved}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Listen carefully and write the sentence..."
                spellCheck={false}
              />
              <div className="wlab-actions">
                {!solved ? (
                  <button type="submit" className="go" disabled={!typed.trim()}>Check ✓</button>
                ) : (
                  <button type="button" className="go" onClick={() => switchItem('dictation', (safeIdx + 1) % DICTATION_5AP.length)}>Next →</button>
                )}
              </div>
            </form>
          )}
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
