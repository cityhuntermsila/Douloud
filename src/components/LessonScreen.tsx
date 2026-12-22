import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LESSON_INTROS, LESSON_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import { LEVELS, VocabItem, shuffle } from '../data/curriculum';
import { LESSONS_5AP } from '../data/workbook5ap';
import { useCompanion } from '../utils/companion';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { MascotMood } from './CharacterMascot';
import { EmojiArtwork, SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

interface LessonScreenProps {
  levelIndex: number;
  onStartQuiz: () => void;
  onOpenPractice: () => void;
}

type LessonTab = 'words' | 'sentences' | 'dialogue' | 'grammar' | 'museum' | 'dress';

export const LessonScreen: React.FC<LessonScreenProps> = ({
  levelIndex,
  onStartQuiz,
  onOpenPractice,
}) => {
  const isWorkbookLesson = levelIndex >= 0 && levelIndex < LESSONS_5AP.length;
  const wbLesson = isWorkbookLesson ? LESSONS_5AP[levelIndex] : null;
  const level = LEVELS[levelIndex] || LEVELS[0];
  const introPair = LESSON_INTROS[levelIndex] || LESSON_INTROS[0];

  const [companion] = useCompanion();
  const [tab, setTab] = useState<LessonTab>('words');
  const [museumFullscreen, setMuseumFullscreen] = useState(false);
  const [dressFullscreen, setDressFullscreen] = useState(false);
  const [museumSeedWho, setMuseumSeedWho] = useState<number>(() => (companion === 'boy' ? 0 : 1));
  const museumIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [seenSet, setSeenSet] = useState<Set<string>>(() => new Set());
  const [litKey, setLitKey] = useState<string | null>(null);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>(companion);
  const [guideLine, setGuideLine] = useState<{ en: string; ar: string }>({
    en: introPair[companion].en,
    ar: introPair[companion].ar,
  });
  const [mascotMood, setMascotMood] = useState<MascotMood>(introPair[companion].mood);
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
    const line = pair[companion];
    setTab('words');
    setMuseumFullscreen(false);
    setDressFullscreen(false);
    setSeenSet(new Set());
    setLitKey(null);
    setActiveLineIdx(null);
    setActiveSpeaker(companion);
    setGuideLine({ en: line.en, ar: line.ar });
    setMascotMood(line.mood);
    setTapSeq((n) => n + 1);
    const introId = window.setTimeout(() => {
      speak(line.en, 0.86, companion);
    }, 150);
    const settleId = window.setTimeout(() => setMascotMood('idle'), 3600);
    timersRef.current.push(introId, settleId);
    return () => {
      clearTimers();
      stopSpeaking();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const openMuseum = () => {
    clearTimers();
    stopSpeaking();
    sfx.tap();
    setMuseumSeedWho(companion === 'boy' ? 0 : 1);
    setTab('museum');
    setMuseumFullscreen(false);
    setDressFullscreen(false);
  };

  const openDressUp = () => {
    clearTimers();
    stopSpeaking();
    sfx.tap();
    setTab('dress');
    setMuseumFullscreen(false);
    setDressFullscreen(false);
  };

  useEffect(() => {
    if (tab !== 'museum') return;
    museumIframeRef.current?.contentWindow?.postMessage(
      { type: 'douloud-companion', who: companion === 'boy' ? 0 : 1 },
      window.location.origin
    );
  }, [companion, tab]);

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
        <h1 className="sign top" style={{ fontSize: 'clamp(19px, 2.7vw, 27px)', padding: '2px 18px', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {wbLesson ? (
            <>
              <EmojiArtwork emojis={wbLesson.icon} size={28} />
              <span>Lesson {wbLesson.num} · {wbLesson.title}</span>
            </>
          ) : (
            level.name
          )}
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
                ['words', '1. Words', 'badge_vocabulary'],
                ['sentences', '2. Key Sentences', 'badge_reading_corner'],
                ['dialogue', '3. Dialogue', 'badge_dialogue'],
                ['grammar', '4. Grammar', 'badge_grammar'],
                ...(wbLesson.num === 1
                  ? ([
                      ['museum', '5. 3D Museum', 'badge_daily_mission'],
                      ['dress', '6. Dress Up', 'badge_word_games'],
                    ] as Array<[LessonTab, string, string]>)
                  : []),
              ] as Array<[LessonTab, string, string]>
            ).map(([id, label, badge]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`lesson5-tab${tab === id ? ' cur' : ''}`}
                onClick={() => {
                  if (id === 'museum') {
                    openMuseum();
                    return;
                  }
                  if (id === 'dress') {
                    openDressUp();
                    return;
                  }
                  clearTimers();
                  stopSpeaking();
                  sfx.tap();
                  setTab(id);
                  setMuseumFullscreen(false);
                  setDressFullscreen(false);
                  const tabIntro = LESSON_TAB_INTROS[id];
                  setActiveSpeaker(companion);
                  setGuideLine({ en: tabIntro.en, ar: tabIntro.ar });
                  setMascotMood(tabIntro.mood);
                  setTapSeq((n) => n + 1);
                  const tid = window.setTimeout(() => {
                    speak(tabIntro.en, 0.86, companion);
                  }, 100);
                  timersRef.current.push(tid);
                }}
              >
                <img src={`/assets/icons/${badge}.png?v=5`} alt="" className="tab-badge-ico" draggable={false} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}

        <div className={`lesson5-body${(tab === 'museum' || tab === 'dress') && wbLesson?.num === 1 ? ' museum-active' : ''}`}>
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
              {wbLesson.num === 1 && (
                <div className="lesson1-hero-banner">
                  <img
                    src="/assets/banners/lesson1-jobs-banner.jpg"
                    alt="Lesson 1 · Jobs and Occupations"
                  />
                  <div className="lesson1-hero-actions">
                    <button
                      type="button"
                      className="lesson1-museum-launch"
                      onClick={openMuseum}
                    >
                      <span aria-hidden="true">🏛️</span>
                      <span>Enter 3D Museum</span>
                      <small className="ar">متحف المهن</small>
                    </button>
                    <button
                      type="button"
                      className="lesson1-museum-launch lesson1-dress-launch"
                      onClick={openDressUp}
                    >
                      <span aria-hidden="true">👔</span>
                      <span>Dress Up</span>
                      <small className="ar">غرفة الملابس</small>
                    </button>
                  </div>
                </div>
              )}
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
                        <EmojiArtwork word={item.w} emojis={item.icon || '✨'} size={38} />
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
                            <EmojiArtwork word={item.w} emojis={item.icon || '📌'} size={38} />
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
                      <EmojiArtwork emojis={line.icon} size={22} /> {line.speaker}:
                    </span>
                    <span className="lesson5-dial-tx">{line.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : tab === 'museum' && wbLesson.num === 1 ? (
            <div className={`museum-embed-shell${museumFullscreen ? ' fullscreen' : ''}`}>
              <div className="museum-embed-bar">
                <span className="museum-embed-title">
                  🏛️ Museum of Jobs · <span className="ar">متحف المهن والوظائف</span>
                </span>
                <button
                  type="button"
                  className="museum-fs-btn"
                  onClick={() => {
                    sfx.tap();
                    setMuseumFullscreen((prev) => !prev);
                  }}
                >
                  {museumFullscreen ? '← Back to Lesson 1' : '⛶ Fullscreen'}
                </button>
              </div>
              <iframe
                ref={museumIframeRef}
                src={`/games/museum-of-jobs.html?who=${museumSeedWho}&v=4`}
                title="Museum of Jobs 3D Platform"
                className="museum-embed-frame"
                allow="autoplay; fullscreen"
              />
            </div>
          ) : tab === 'dress' && wbLesson.num === 1 ? (
            <div className={`museum-embed-shell${dressFullscreen ? ' fullscreen' : ''}`}>
              <div className="museum-embed-bar">
                <span className="museum-embed-title">
                  👔 Dressing Room · <span className="ar">غرفة الملابس</span>
                </span>
                <button
                  type="button"
                  className="museum-fs-btn"
                  onClick={() => {
                    sfx.tap();
                    setDressFullscreen((prev) => !prev);
                  }}
                >
                  {dressFullscreen ? '← Back to Lesson 1' : '⛶ Fullscreen'}
                </button>
              </div>
              <iframe
                src="/games/dress-up-jobs.html?v=1"
                title="Dressing Room Jobs 3D Game"
                className="museum-embed-frame"
                allow="autoplay; fullscreen"
              />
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
            <button className="go btn-with-badge" type="button" onClick={onStartQuiz}>
              <img src="/assets/icons/badge_quiz_time.png?v=5" alt="" className="tab-badge-ico" draggable={false} />
              <span>Let&apos;s play!</span>
            </button>
            {isWorkbookLesson && (
              <button className="go alt btn-with-badge" type="button" onClick={onOpenPractice}>
                <img src="/assets/icons/badge_homework.png?v=5" alt="" className="tab-badge-ico" draggable={false} />
                <span>Practice!</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
