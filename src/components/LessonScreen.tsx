import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LESSON_INTROS, LESSON_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import { LEVELS, VocabItem, shuffle } from '../data/curriculum';
import { LESSONS_5AP } from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { MascotMood } from './CharacterMascot';
import { EmojiArtwork, SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

interface LessonScreenProps {
  levelIndex: number;
  onStartQuiz: () => void;
  onOpenPractice: () => void;
}

type LessonTab = 'words' | 'sentences' | 'dialogue' | 'grammar';

export const LessonScreen: React.FC<LessonScreenProps> = ({
  levelIndex,
  onStartQuiz,
  onOpenPractice,
}) => {
  const isWorkbookLesson = levelIndex >= 0 && levelIndex < LESSONS_5AP.length;
  const wbLesson = isWorkbookLesson ? LESSONS_5AP[levelIndex] : null;
  const level = LEVELS[levelIndex] || LEVELS[0];
  const introPair = LESSON_INTROS[levelIndex] || LESSON_INTROS[0];

  const [tab, setTab] = useState<LessonTab>('words');
  const [seenSet, setSeenSet] = useState<Set<string>>(() => new Set());
  const [litKey, setLitKey] = useState<string | null>(null);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(introPair.defaultSpeaker);
  const [guideLine, setGuideLine] = useState<{ en: string; ar: string }>({
    en: introPair[introPair.defaultSpeaker].en,
    ar: introPair[introPair.defaultSpeaker].ar,
  });
  const [mascotMood, setMascotMood] = useState<MascotMood>(introPair[introPair.defaultSpeaker].mood);
  const [tapSeq, setTapSeq] = useState(0);
  const timersRef = useRef<number[]>([]);

  const challengeCards = useMemo<VocabItem[]>(() => {
    if (isWorkbookLesson) return [];
    return shuffle(level.pools.flat()).slice(0, 12);
  }, [isWorkbookLesson, level]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();
    stopSpeaking();
    const pair = LESSON_INTROS[levelIndex] || LESSON_INTROS[0];
    const def = pair.defaultSpeaker;
    const line = pair[def];
    setTab('words');
    setSeenSet(new Set());
    setLitKey(null);
    setActiveLineIdx(null);
    setActiveSpeaker(def);
    setGuideLine({ en: line.en, ar: line.ar });
    setMascotMood(line.mood);
    setTapSeq((n) => n + 1);
    const introId = window.setTimeout(() => {
      speak(line.en, 0.86, def);
    }, 150);
    const settleId = window.setTimeout(() => setMascotMood('idle'), 3600);
    timersRef.current.push(introId, settleId);
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, [levelIndex]);

  const presentSpeaker = (who: SpeakerId) => {
    clearTimers();
    sfx.greet();
    const line = introPair[who];
    setActiveSpeaker(who);
    setGuideLine({ en: line.en, ar: line.ar });
    setMascotMood(line.mood);
    setTapSeq((n) => n + 1);
    speak(line.en, 0.86, who);
  };

  const handleTapWord = (key: string, word: string) => {
    speak(word);
    setSeenSet((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    setLitKey(key);
    setTapSeq((n) => n + 1);
    setMascotMood('cheer');
    const t1 = window.setTimeout(() => setLitKey((cur) => (cur === key ? null : cur)), 450);
    const t2 = window.setTimeout(() => setMascotMood('idle'), 1100);
    timersRef.current.push(t1, t2);
  };

  const handlePlayDialogue = () => {
    if (!wbLesson) return;
    clearTimers();
    stopSpeaking();
    sfx.tap();
    let delay = 0;
    wbLesson.dialogue.forEach((line, idx) => {
      const id = window.setTimeout(() => {
        setActiveLineIdx(idx);
        setMascotMood('proud');
        setTapSeq((n) => n + 1);
        speak(line.text, 0.84);
      }, delay);
      timersRef.current.push(id);
      delay += Math.max(1900, line.text.length * 75 + 450);
    });
    const endId = window.setTimeout(() => {
      setActiveLineIdx(null);
      setMascotMood('idle');
    }, delay);
    timersRef.current.push(endId);
  };

  return (
    <section className="scr lesson5-scr" aria-label="Lesson">
      <div className="lesson5-head">
        <h1 className="sign top" style={{ fontSize: 'clamp(19px, 2.7vw, 27px)', padding: '2px 18px' }}>
          {wbLesson ? `${wbLesson.icon} Lesson ${wbLesson.num} · ${wbLesson.title}` : level.name}
        </h1>
        <p className="fair-caption ar" style={{ margin: 0, fontSize: 13.5, padding: '2px 12px' }}>
          {wbLesson ? `${wbLesson.ar} · ${wbLesson.seqMeta}` : level.ar}
        </p>
      </div>

      <div className="panel lesson-panel lesson5-panel">
        {wbLesson && (
          <div className="lesson5-tabs" role="tablist" aria-label="Lesson sections">
            {(
              [
                ['words', '1. Words'],
                ['sentences', '2. Key Sentences'],
                ['dialogue', '3. Dialogue'],
                ['grammar', '4. Grammar'],
              ] as Array<[LessonTab, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`lesson5-tab${tab === id ? ' cur' : ''}`}
                onClick={() => {
                  clearTimers();
                  stopSpeaking();
                  sfx.tap();
                  setTab(id);
                  const tabIntro = LESSON_TAB_INTROS[id];
                  setActiveSpeaker(tabIntro.speaker);
                  setGuideLine({ en: tabIntro.en, ar: tabIntro.ar });
                  setMascotMood(tabIntro.mood);
                  setTapSeq((n) => n + 1);
                  const tid = window.setTimeout(() => {
                    speak(tabIntro.en, 0.86, tabIntro.speaker);
                  }, 100);
                  timersRef.current.push(tid);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="lesson5-body">
          {!wbLesson ? (
            <div className="lgrid">
              {challengeCards.map((card, k) => {
                const key = `ch-${k}`;
                const seen = seenSet.has(key);
                const lit = litKey === key;
                return (
                  <button
                    key={`${card.w}-${k}`}
                    className={`lt${seen ? ' seen' : ''}${lit ? ' lit' : ''}`}
                    type="button"
                    onClick={() => handleTapWord(key, card.w)}
                  >
                    <EmojiArtwork emojis={card.p || '⭐'} size={34} />
                    <span>{card.w}</span>
                  </button>
                );
              })}
            </div>
          ) : tab === 'words' ? (
            <div className="lesson5-words-wrap">
              <div className="lesson5-vocab-grid">
                {wbLesson.words.map((item, k) => {
                  const key = `m-${k}`;
                  return (
                    <button
                      key={`${item.w}-${k}`}
                      type="button"
                      className={`lesson5-vcard${seenSet.has(key) ? ' seen' : ''}${litKey === key ? ' lit' : ''}`}
                      onClick={() => handleTapWord(key, item.w)}
                    >
                      <span className="lesson5-vico" aria-hidden="true">
                        {item.icon || '✨'}
                      </span>
                      <span className="lesson5-vtxt">
                        <b>{item.w}</b>
                        <small className="ar">{item.ar}</small>
                      </span>
                    </button>
                  );
                })}
              </div>

              {wbLesson.subWords.length > 0 && (
                <>
                  <div className="lesson5-sub-title">{wbLesson.subGroupTitle}</div>
                  <div className="lesson5-vocab-grid sub">
                    {wbLesson.subWords.map((item, k) => {
                      const key = `s-${k}`;
                      return (
                        <button
                          key={`${item.w}-${k}`}
                          type="button"
                          className={`lesson5-vcard${seenSet.has(key) ? ' seen' : ''}${litKey === key ? ' lit' : ''}`}
                          onClick={() => handleTapWord(key, item.w)}
                        >
                          <span className="lesson5-vico" aria-hidden="true">
                            {item.icon || '📌'}
                          </span>
                          <span className="lesson5-vtxt">
                            <b>{item.w}</b>
                            <small className="ar">{item.ar}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          ) : tab === 'sentences' ? (
            <div className="lesson5-sent-list">
              {wbLesson.keySentences.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="lesson5-sent-row"
                  onClick={() => handleTapWord(`ks-${idx}`, s.en)}
                >
                  <span className="rb blue lesson5-spk" aria-hidden="true">
                    <SpeakerIcon size={18} waves={1} />
                  </span>
                  <span className="lesson5-sent-txt">
                    <b>{s.en}</b>
                    <small className="ar">{s.ar}</small>
                  </span>
                </button>
              ))}
            </div>
          ) : tab === 'dialogue' ? (
            <div className="lesson5-dialogue-wrap">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 13.5, fontWeight: 800, color: '#6b5430' }}>
                  Read, listen, and act it out!
                </span>
                <button type="button" className="go alt" style={{ minHeight: 34, padding: '2px 14px', fontSize: 14 }} onClick={handlePlayDialogue}>
                  ▶ Play Dialogue
                </button>
              </div>
              <div className="lesson5-dial-list">
                {wbLesson.dialogue.map((line, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`lesson5-dial-row${activeLineIdx === idx ? ' cur' : ''}`}
                    onClick={() => {
                      clearTimers();
                      setActiveLineIdx(idx);
                      speak(line.text);
                    }}
                  >
                    <span className="lesson5-dial-sp">
                      {line.icon} {line.speaker}:
                    </span>
                    <span className="lesson5-dial-tx">{line.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="lesson5-grammar-grid">
              {wbLesson.grammar.map((g, idx) => (
                <div key={idx} className="lesson5-gram-card">
                  <b>{g.title}</b>
                  {g.ar && <small className="ar">{g.ar}</small>}
                  {g.lines.map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lesson5-foot">
          <MascotGuideBar
            compact
            speaker={activeSpeaker}
            mood={mascotMood}
            en={guideLine.en}
            ar={guideLine.ar}
            reactionKey={tapSeq}
            onTapGirl={() => presentSpeaker('girl')}
            onTapBoy={() => presentSpeaker('boy')}
            onReplay={() => {
              sfx.tap();
              setTapSeq((n) => n + 1);
              speak(guideLine.en, 0.86, activeSpeaker);
            }}
          />

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', flex: 'none' }}>
            <button className="go" type="button" onClick={onStartQuiz}>
              Let&apos;s play!
            </button>
            {isWorkbookLesson && (
              <button className="go alt" type="button" onClick={onOpenPractice}>
                Practice!
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
