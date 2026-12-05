import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PRONUN_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import {
  INTONATION_EXAMPLES_5AP,
  INTONATION_QUIZ_5AP,
  PRONUNCIATION_GROUPS_5AP,
} from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import {
  ActiveListener,
  isVoiceRecognitionAvailable,
  startEnglishRecognition,
} from '../utils/speechRecognition';
import { loadPronunciationProgress, savePronunciationProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

type PronunTab = 'sounds' | 'classify' | 'intonation';

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function matchesSpoken(transcripts: string[], targetWord: string): boolean {
  const exp = targetWord.toLowerCase();
  for (const raw of transcripts) {
    const cleaned = raw.toLowerCase().replace(/[^a-z\s]/g, '').trim();
    if (!cleaned) continue;
    for (const token of [cleaned, ...cleaned.split(/\s+/)]) {
      if (token === exp) return true;
      if (exp.length >= 4 && levenshtein(token, exp) <= 1) return true;
    }
  }
  return false;
}

export const PronunciationScreen: React.FC = () => {
  const [tab, setTab] = useState<PronunTab>('sounds');
  const [groupIdx, setGroupIdx] = useState(0);
  const [selectedWord, setSelectedWord] = useState(PRONUNCIATION_GROUPS_5AP[0].leftWords[0]);
  const [slowMode, setSlowMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>(loadPronunciationProgress);

  // Classify state
  const [classifyPickedWord, setClassifyPickedWord] = useState<string | null>(null);
  const [sortedLeft, setSortedLeft] = useState<string[]>([]);
  const [sortedRight, setSortedRight] = useState<string[]>([]);
  const [classifyWrong, setClassifyWrong] = useState(false);

  // Intonation quiz state
  const [intoAns, setIntoAns] = useState<Record<number, string>>({});
  const [intoWrong, setIntoWrong] = useState<number | null>(null);

  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>('girl');
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: PRONUN_TAB_INTROS.sounds.girl.en,
    ar: PRONUN_TAB_INTROS.sounds.girl.ar,
  });

  const recRef = useRef<ActiveListener | null>(null);
  const groupInitRef = useRef(true);
  const micAvailable = useMemo(() => isVoiceRecognitionAvailable(), []);
  const group = PRONUNCIATION_GROUPS_5AP[groupIdx];
  const ttsRate = slowMode ? 0.56 : 0.84;

  const stopMic = useCallback(() => {
    if (recRef.current) {
      recRef.current.stop();
      recRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    stopMic();
    if (groupInitRef.current) {
      groupInitRef.current = false;
    } else {
      stopSpeaking();
    }
    setSelectedWord(group.leftWords[0]);
    setSortedLeft([]);
    setSortedRight([]);
    setClassifyPickedWord(group.classifyWords[0] || null);
    setClassifyWrong(false);
  }, [groupIdx, group, stopMic]);

  useEffect(() => {
    const pair = PRONUN_TAB_INTROS[tab];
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

  useEffect(() => stopMic, [stopMic]);

  const presentPronunSpeaker = (who: SpeakerId) => {
    stopMic();
    sfx.greet();
    const line = PRONUN_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  const markWord = (w: string) => {
    setMastered((prev) => {
      if (prev[w]) return prev;
      const next = { ...prev, [w]: true };
      savePronunciationProgress(next);
      return next;
    });
  };

  const handleListenWord = (w: string) => {
    stopMic();
    sfx.tap();
    setSelectedWord(w);
    speak(w, ttsRate);
    setMascotMood('proud');
    setMascotSeq((n) => n + 1);
  };

  const handleSpeakPractice = () => {
    if (isListening) {
      stopMic();
      return;
    }
    if (!micAvailable) {
      markWord(selectedWord);
      sfx.ok();
      setMascotMood('cheer');
      setFeedback({ en: `Practised "${selectedWord}" aloud!`, ar: `أحسنت في نطق «${selectedWord}»!` });
      return;
    }
    stopSpeaking();
    setIsListening(true);
    setMascotMood('listening');
    setFeedback({
      en: `Listening... Say "${selectedWord}" clearly!`,
      ar: `أستمع إليك... انطق «${selectedWord}» بوضوح!`,
    });
    recRef.current = startEnglishRecognition({
      onResult: (alts) => {
        setIsListening(false);
        recRef.current = null;
        if (matchesSpoken(alts, selectedWord)) {
          markWord(selectedWord);
          sfx.win();
          setMascotMood('celebrate');
          setMascotSeq((n) => n + 1);
          setFeedback({ en: `Great pronunciation of "${selectedWord}"!`, ar: `نطق رائع لكلمة «${selectedWord}»!` });
        } else {
          sfx.no();
          setMascotMood('encourage');
          setMascotSeq((n) => n + 1);
          setFeedback({
            en: alts[0] ? `I heard "${alts[0]}". Try "${selectedWord}" again!` : `Try "${selectedWord}" once more!`,
            ar: 'استمع مجدداً وحاول مرة أخرى!',
          });
          speak(selectedWord, 0.65);
        }
      },
      onError: () => {
        setIsListening(false);
        recRef.current = null;
        setMascotMood('encourage');
        setFeedback({
          en: 'Mic unavailable — listen and practice aloud!',
          ar: 'استمع إلى الكلمة وتدرّب على نطقها بصوت عالٍ!',
        });
      },
      onEnd: () => {
        setIsListening(false);
        recRef.current = null;
      },
    });
  };

  const handleSortWord = (side: 'left' | 'right') => {
    if (!classifyPickedWord) return;
    const isCorrect =
      side === 'left'
        ? group.classifyLeft.includes(classifyPickedWord)
        : group.classifyRight.includes(classifyPickedWord);

    if (isCorrect) {
      sfx.ok();
      speak(classifyPickedWord, ttsRate);
      if (side === 'left') setSortedLeft((prev) => [...prev, classifyPickedWord]);
      else setSortedRight((prev) => [...prev, classifyPickedWord]);
      markWord(`cls:${classifyPickedWord}`);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);

      const used = new Set([...sortedLeft, ...sortedRight, classifyPickedWord]);
      const nextWord = group.classifyWords.find((w) => !used.has(w)) || null;
      setClassifyPickedWord(nextWord);
      if (!nextWord) {
        sfx.win();
        setMascotMood('celebrate');
        setFeedback({ en: 'All 10 words classified correctly!', ar: 'أحسنت! صنّفت جميع الكلمات العشر بنجاح!' });
      }
    } else {
      sfx.no();
      setClassifyWrong(true);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      setFeedback({ en: `Listen carefully to "${classifyPickedWord}" and try the other sound!`, ar: 'استمع للصوت وجرّب الخانة الأخرى!' });
      speak(classifyPickedWord, 0.65);
      window.setTimeout(() => setClassifyWrong(false), 450);
    }
  };

  const handleIntonationPick = (idx: number, mark: '↗' | '↘') => {
    if (intoAns[idx]) return;
    const item = INTONATION_QUIZ_5AP[idx];
    speak(item.sentence, 0.85);
    if (mark === item.answer) {
      sfx.ok();
      const next = { ...intoAns, [idx]: mark };
      setIntoAns(next);
      markWord(`into:${idx}`);
      setMascotMood('cheer');
      setMascotSeq((n) => n + 1);
      if (Object.keys(next).length >= INTONATION_QUIZ_5AP.length) {
        sfx.win();
        setMascotMood('celebrate');
      }
    } else {
      sfx.no();
      setIntoWrong(idx);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setIntoWrong(null), 450);
    }
  };

  const sortedSet = new Set([...sortedLeft, ...sortedRight]);
  const remainingWords = group.classifyWords.filter((w) => !sortedSet.has(w));

  return (
    <section className="scr pronun-scr pronun5-scr" aria-label="Pronunciation 5AP">
      <div className="pronun-backdrop" aria-hidden="true">
        <div className="pronun-sun" />
        <div className="pronun-hills" />
      </div>

      <div className="top pronun-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Pronunciation activities">
          {(
            [
              ['sounds', '🎤 Target Sounds'],
              ['classify', '📦 Classify Sounds'],
              ['intonation', '↗↘ Intonation'],
            ] as Array<[PronunTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`pronun-mode-btn${tab === id ? ' cur' : ''}`}
              onClick={() => {
                sfx.tap();
                setTab(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab !== 'intonation' && (
          <div className="pronun-groups" role="tablist" aria-label="5AP sound pairs">
            {PRONUNCIATION_GROUPS_5AP.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={idx === groupIdx}
                className={`pronun-group-pill${idx === groupIdx ? ' cur' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setGroupIdx(idx);
                }}
              >
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="panel pronun5-panel">
        {tab === 'sounds' && (
          <div className="pronun5-sounds-wrap">
            <div className="pronun5-contrast-grid">
              <div className="pronun5-col">
                <div className="pronun5-col-head">
                  <b>{group.leftSymbol}</b>
                  <span>{group.leftDescEn}</span>
                  <small className="ar">{group.leftDescAr}</small>
                </div>
                <div className="pronun5-word-chips">
                  {group.leftWords.map((w) => (
                    <button
                      key={w}
                      type="button"
                      className={`pronun5-wchip${selectedWord === w ? ' cur' : ''}${mastered[w] ? ' done' : ''}`}
                      onClick={() => handleListenWord(w)}
                    >
                      {w} {mastered[w] ? '★' : ''}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pronun5-col">
                <div className="pronun5-col-head">
                  <b>{group.rightSymbol}</b>
                  <span>{group.rightDescEn}</span>
                  <small className="ar">{group.rightDescAr}</small>
                </div>
                <div className="pronun5-word-chips">
                  {group.rightWords.map((w) => (
                    <button
                      key={w}
                      type="button"
                      className={`pronun5-wchip${selectedWord === w ? ' cur' : ''}${mastered[w] ? ' done' : ''}`}
                      onClick={() => handleListenWord(w)}
                    >
                      {w} {mastered[w] ? '★' : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {group.minimalPairs.length > 0 && (
              <div className="pronun5-minimal">
                <b>Minimal pairs:</b>
                {group.minimalPairs.map((mp) => (
                  <button
                    key={`${mp.left}-${mp.right}`}
                    type="button"
                    className="pronun5-mp-btn"
                    onClick={() => {
                      speak(`${mp.left}. ${mp.right}`, ttsRate);
                    }}
                  >
                    {mp.left} / {mp.right}
                  </button>
                ))}
              </div>
            )}

            <div className="pronun5-twister">
              <button
                type="button"
                className="rb blue prac5-spk"
                onClick={() => speak(group.tongueTwister, ttsRate)}
                aria-label="Listen to tongue twister"
              >
                <SpeakerIcon size={18} waves={2} />
              </button>
              <span>
                <b>👅 Tongue Twister:</b> {group.tongueTwister}
              </span>
            </div>

            <div className="pronun5-practice-bar">
              <button
                type="button"
                className={`pronun-speed-btn${slowMode ? ' slow' : ''}`}
                onClick={() => {
                  sfx.tap();
                  setSlowMode((s) => !s);
                }}
              >
                {slowMode ? '🐢 Slow' : '🐇 Normal'}
              </button>
              <button
                type="button"
                className="go alt"
                style={{ minHeight: 36, padding: '2px 16px', fontSize: 15 }}
                onClick={() => speak(selectedWord, ttsRate)}
              >
                🔊 {selectedWord}
              </button>
              <button
                type="button"
                className={`go${isListening ? ' alt' : ''}`}
                style={{ minHeight: 36, padding: '2px 18px', fontSize: 15 }}
                onClick={handleSpeakPractice}
              >
                {isListening ? '🛑 Listening…' : `🎤 Say "${selectedWord}"`}
              </button>
            </div>
          </div>
        )}

        {tab === 'classify' && (
          <div className="pronun5-classify-wrap">
            <div className="pronun5-bank">
              {remainingWords.length === 0 ? (
                <span className="pronun5-all-sorted">⭐ All 10 words sorted! Choose another sound pair above.</span>
              ) : (
                remainingWords.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className={`pronun5-sort-chip${classifyPickedWord === w ? ' cur' : ''}${classifyWrong && classifyPickedWord === w ? ' no' : ''}`}
                    onClick={() => {
                      sfx.tap();
                      setClassifyPickedWord(w);
                      speak(w, ttsRate);
                    }}
                  >
                    {w}
                  </button>
                ))
              )}
            </div>

            <div className="pronun5-buckets">
              <button
                type="button"
                className="pronun5-bucket"
                disabled={!classifyPickedWord}
                onClick={() => handleSortWord('left')}
              >
                <span className="pronun5-bhead">{group.leftSymbol} (Tap to place here)</span>
                <div className="pronun5-blist">
                  {sortedLeft.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </div>
              </button>

              <button
                type="button"
                className="pronun5-bucket"
                disabled={!classifyPickedWord}
                onClick={() => handleSortWord('right')}
              >
                <span className="pronun5-bhead">{group.rightSymbol} (Tap to place here)</span>
                <div className="pronun5-blist">
                  {sortedRight.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </div>
              </button>
            </div>
          </div>
        )}

        {tab === 'intonation' && (
          <div className="pronun5-into-wrap">
            <div className="pronun5-into-examples">
              {INTONATION_EXAMPLES_5AP.map((ex, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="pronun5-into-ex"
                  onClick={() => speak(ex.sentence, 0.85)}
                >
                  <b>{ex.mark}</b>
                  <span>{ex.sentence}</span>
                </button>
              ))}
            </div>

            <div className="pronun5-into-quiz">
              <b>Exercise · Choose ↗ (Rising) or ↘ (Falling):</b>
              {INTONATION_QUIZ_5AP.map((q, idx) => {
                const ans = intoAns[idx];
                return (
                  <div key={idx} className={`prac5-tf-row${ans ? ' ok' : ''}${intoWrong === idx ? ' no' : ''}`}>
                    <button
                      type="button"
                      className="pronun5-into-play"
                      onClick={() => speak(q.sentence, 0.85)}
                    >
                      🔊 {idx + 1}. {q.sentence}
                    </button>
                    <div className="prac5-tf-btns">
                      {(['↗', '↘'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          disabled={Boolean(ans)}
                          className={`prac5-tf-btn${ans === m ? ' active' : ''}`}
                          onClick={() => handleIntonationPick(idx, m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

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
