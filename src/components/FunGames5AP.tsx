import React, { useEffect, useMemo, useState } from 'react';
import { GAME_TAB_INTROS, SpeakerId } from '../data/activityIntros';
import { shuffle } from '../data/curriculum';
import {
  MEMORY_PAIRS_5AP,
  ODD_ONE_OUT_5AP,
  RIDDLES_5AP,
  TOWN_MAP_GRID_5AP,
  TOWN_MAP_MISSIONS_5AP,
  WORD_SCRAMBLES_5AP,
} from '../data/workbook5ap';
import { sfx, speak, stopSpeaking } from '../utils/audio';
import { loadFunGamesProgress, saveFunGamesProgress } from '../utils/storage';
import { MascotMood } from './CharacterMascot';
import { SpeakerIcon } from './FairSprites';
import { MascotGuideBar } from './MascotGuideBar';

interface FunGames5APProps {
  onStartQuickQuiz: () => void;
}

type GameTab = 'riddles' | 'odd' | 'scramble' | 'memory' | 'townmap';

function extractPlaceName(cell: string): string {
  return cell
    .replace(/^[^\w\s]+\s*/u, '')
    .trim()
    .toLowerCase();
}

export const FunGames5AP: React.FC<FunGames5APProps> = ({ onStartQuickQuiz }) => {
  const [tab, setTab] = useState<GameTab>('riddles');
  const [progress, setProgress] = useState<Record<string, number>>(loadFunGamesProgress);
  const [activeSpeaker, setActiveSpeaker] = useState<SpeakerId>('boy');
  const [mascotMood, setMascotMood] = useState<MascotMood>('wave');
  const [mascotSeq, setMascotSeq] = useState(0);
  const [feedback, setFeedback] = useState<{ en: string; ar: string }>({
    en: GAME_TAB_INTROS.riddles.boy.en,
    ar: GAME_TAB_INTROS.riddles.boy.ar,
  });

  useEffect(() => {
    const pair = GAME_TAB_INTROS[tab];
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

  const presentGameSpeaker = (who: SpeakerId) => {
    sfx.greet();
    const line = GAME_TAB_INTROS[tab][who];
    setActiveSpeaker(who);
    setMascotMood(line.mood);
    setMascotSeq((n) => n + 1);
    setFeedback({ en: line.en, ar: line.ar });
    speak(line.en, 0.86, who);
  };

  // 1. Riddles
  const [riddleIdx, setRiddleIdx] = useState(0);
  const [riddleOk, setRiddleOk] = useState<string | null>(null);
  const [riddleNo, setRiddleNo] = useState<string | null>(null);

  // 2. Odd one out
  const [oddIdx, setOddIdx] = useState(0);
  const [oddOk, setOddOk] = useState<string | null>(null);
  const [oddNo, setOddNo] = useState<string | null>(null);

  // 3. Word Scramble
  const [scrIdx, setScrIdx] = useState(0);
  const [scrPicked, setScrPicked] = useState<number[]>([]);
  const [scrOk, setScrOk] = useState(false);
  const [scrWrong, setScrWrong] = useState(false);

  // 4. Memory Cards (Set 1: Jobs 0..5, Set 2: Hobbies 6..11)
  const [memSetIdx, setMemSetIdx] = useState<0 | 1>(0);
  const [memRun, setMemRun] = useState(0);
  const [memFlipped, setMemFlipped] = useState<string[]>([]);
  const [memMatched, setMemMatched] = useState<Set<string>>(() => new Set());
  const [memLock, setMemLock] = useState(false);

  // 5. Town Map
  const [mapIdx, setMapIdx] = useState(0);
  const [mapOk, setMapOk] = useState<string | null>(null);
  const [mapWrong, setMapWrong] = useState<string | null>(null);

  const awardGame = (key: string) => {
    setProgress((prev) => {
      if ((prev[key] || 0) >= 3) return prev;
      const next = { ...prev, [key]: 3 };
      saveFunGamesProgress(next);
      return next;
    });
  };

  // Current items
  const riddle = RIDDLES_5AP[riddleIdx];
  const odd = ODD_ONE_OUT_5AP[oddIdx];
  const scramble = WORD_SCRAMBLES_5AP[scrIdx];

  const memCards = useMemo(() => {
    const slice = MEMORY_PAIRS_5AP.slice(memSetIdx * 6, memSetIdx * 6 + 6);
    const deck: Array<{ id: string; word: string; kind: 'pic' | 'word'; label: string }> = [];
    slice.forEach((p, i) => {
      deck.push({ id: `p-${i}`, word: p.word, kind: 'pic', label: p.icon });
      deck.push({ id: `w-${i}`, word: p.word, kind: 'word', label: p.word });
    });
    return shuffle(deck);
  }, [memSetIdx, memRun]);

  const mission = TOWN_MAP_MISSIONS_5AP[mapIdx];

  // Handlers
  const pickRiddle = (opt: string) => {
    if (riddleOk) return;
    if (opt === riddle.answer) {
      sfx.ok();
      speak(opt);
      setRiddleOk(opt);
      setRiddleNo(null);
      setMascotMood('celebrate');
      setMascotSeq((n) => n + 1);
      awardGame(`rid:${riddleIdx}`);
      setFeedback({ en: `Yes! "${opt}"!`, ar: 'إجابة صحيحة!' });
    } else {
      sfx.no();
      setRiddleNo(opt);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setRiddleNo(null), 450);
    }
  };

  const pickOdd = (w: string) => {
    if (oddOk) return;
    if (w === odd.answer) {
      sfx.ok();
      speak(w);
      setOddOk(w);
      setOddNo(null);
      setMascotMood('celebrate');
      setMascotSeq((n) => n + 1);
      awardGame(`odd:${oddIdx}`);
      setFeedback({ en: `Correct! "${w}" (${odd.reason})`, ar: 'أحسنت! هذه هي الكلمة الدخيلة!' });
    } else {
      sfx.no();
      setOddNo(w);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setOddNo(null), 450);
    }
  };

  const pickScrambleTile = (idx: number) => {
    if (scrOk || scrPicked.includes(idx)) return;
    const expected = scramble.answer;
    const next = [...scrPicked, idx];
    const str = next.map((i) => scramble.letters[i]).join('');
    if (expected.startsWith(str)) {
      sfx.traceStep(str.length / expected.length);
      setScrPicked(next);
      setScrWrong(false);
      if (str === expected) {
        sfx.win();
        speak(expected);
        setScrOk(true);
        setMascotMood('celebrate');
        setMascotSeq((n) => n + 1);
        awardGame(`scr:${scrIdx}`);
        setFeedback({ en: `Awesome! You unscrambled "${expected}"!`, ar: `أحسنت! الكلمة هي «${expected}»!` });
      }
    } else {
      sfx.no();
      setScrWrong(true);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setScrWrong(false), 400);
    }
  };

  const flipMemCard = (id: string) => {
    if (memLock || memFlipped.includes(id)) return;
    const card = memCards.find((c) => c.id === id);
    if (!card || memMatched.has(card.word)) return;
    sfx.tap();
    if (card.kind === 'word') speak(card.word);
    const nextFlipped = [...memFlipped, id];
    setMemFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemLock(true);
      const first = memCards.find((c) => c.id === nextFlipped[0]);
      if (first && first.word === card.word) {
        sfx.ok();
        speak(card.word);
        const nextMatched = new Set(memMatched);
        nextMatched.add(card.word);
        setMemMatched(nextMatched);
        setMascotMood('cheer');
        setMascotSeq((n) => n + 1);
        window.setTimeout(() => {
          setMemFlipped([]);
          setMemLock(false);
          if (nextMatched.size >= 6) {
            sfx.win();
            awardGame(`mem:${memSetIdx}`);
            setFeedback({ en: 'Memory set complete! Try Set 2 too!', ar: 'رائع! أكملت بطاقات الذاكرة!' });
          }
        }, 480);
      } else {
        setMascotMood('encourage');
        window.setTimeout(() => {
          setMemFlipped([]);
          setMemLock(false);
        }, 720);
      }
    }
  };

  const pickMapCell = (rawCell: string) => {
    if (mapOk || rawCell.includes('═') || rawCell.includes('║') || rawCell.includes('Road')) return;
    const place = extractPlaceName(rawCell);
    if (place === mission.answer.toLowerCase()) {
      sfx.win();
      speak(mission.answer);
      setMapOk(mission.answer);
      setMapWrong(null);
      setMascotMood('celebrate');
      setMascotSeq((n) => n + 1);
      awardGame(`map:${mapIdx}`);
      setFeedback({ en: `You found the ${mission.answer}!`, ar: `أحسنت! وصلت إلى المكان الصحيح!` });
    } else {
      sfx.no();
      setMapWrong(place);
      setMascotMood('encourage');
      setMascotSeq((n) => n + 1);
      window.setTimeout(() => setMapWrong(null), 500);
    }
  };

  return (
    <section className="scr fg5-scr" aria-label="Fun Games 5AP">
      <div className="top fg5-top">
        <div className="pronun-mode-bar" role="tablist" aria-label="Fun Games">
          {(
            [
              ['riddles', '🕵️ Who am I?'],
              ['odd', '🙃 Odd One Out'],
              ['scramble', '🔤 Word Scramble'],
              ['memory', '🃏 Memory'],
              ['townmap', '🗺️ Town Map'],
            ] as Array<[GameTab, string]>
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

        <span className="practice-done-chip">⭐ {Object.keys(progress).length}</span>
        <button type="button" className="go alt" style={{ minHeight: 34, padding: '2px 14px', fontSize: 13.5 }} onClick={onStartQuickQuiz}>
          ⚡ Quick Quiz
        </button>
      </div>

      <div className="panel fg5-panel">
        <div className="fg5-body">
          {/* 1. WHO AM I */}
          {tab === 'riddles' && (
            <div className="fg5-center">
              <div className="fg5-nav-row">
                <span className="spell-round tabular-nums">Riddle {riddleIdx + 1} / {RIDDLES_5AP.length}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setRiddleIdx((i) => (i - 1 + RIDDLES_5AP.length) % RIDDLES_5AP.length); setRiddleOk(null); }}>◀</button>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setRiddleIdx((i) => (i + 1) % RIDDLES_5AP.length); setRiddleOk(null); }}>▶</button>
                </div>
              </div>
              <div className="fg5-clue-card">
                <button type="button" className="rb blue prac5-spk" onClick={() => speak(riddle.clue)} aria-label="Listen">
                  <SpeakerIcon size={18} waves={2} />
                </button>
                <b>“{riddle.clue}”</b>
              </div>
              <div className="prac5-choose-opts">
                {riddle.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`opt prac5-opt${riddleOk === opt ? ' ok' : ''}${riddleNo === opt ? ' no' : ''}`}
                    onClick={() => pickRiddle(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {riddleOk && (
                <button type="button" className="go" style={{ minHeight: 36, fontSize: 15 }} onClick={() => { sfx.tap(); setRiddleIdx((i) => (i + 1) % RIDDLES_5AP.length); setRiddleOk(null); }}>
                  Next Riddle →
                </button>
              )}
            </div>
          )}

          {/* 2. ODD ONE OUT */}
          {tab === 'odd' && (
            <div className="fg5-center">
              <div className="fg5-nav-row">
                <span className="spell-round tabular-nums">Set {oddIdx + 1} / {ODD_ONE_OUT_5AP.length}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setOddIdx((i) => (i - 1 + ODD_ONE_OUT_5AP.length) % ODD_ONE_OUT_5AP.length); setOddOk(null); }}>◀</button>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setOddIdx((i) => (i + 1) % ODD_ONE_OUT_5AP.length); setOddOk(null); }}>▶</button>
                </div>
              </div>
              <p style={{ margin: 0, fontWeight: 700, color: '#6b5430' }}>Tap the word that is different!</p>
              <div className="fg5-odd-grid">
                {odd.words.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className={`opt prac5-opt${oddOk === w ? ' ok' : ''}${oddNo === w ? ' no' : ''}`}
                    onClick={() => pickOdd(w)}
                  >
                    {w}
                  </button>
                ))}
              </div>
              {oddOk && (
                <button type="button" className="go" style={{ minHeight: 36, fontSize: 15 }} onClick={() => { sfx.tap(); setOddIdx((i) => (i + 1) % ODD_ONE_OUT_5AP.length); setOddOk(null); }}>
                  Next Set →
                </button>
              )}
            </div>
          )}

          {/* 3. WORD SCRAMBLE */}
          {tab === 'scramble' && (
            <div className="fg5-center">
              <div className="fg5-nav-row">
                <span className="spell-round tabular-nums">Word {scrIdx + 1} / {WORD_SCRAMBLES_5AP.length}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setScrIdx((i) => (i - 1 + WORD_SCRAMBLES_5AP.length) % WORD_SCRAMBLES_5AP.length); setScrPicked([]); setScrOk(false); }}>◀</button>
                  <button type="button" className="fg5-mini-btn" onClick={() => { sfx.tap(); setScrIdx((i) => (i + 1) % WORD_SCRAMBLES_5AP.length); setScrPicked([]); setScrOk(false); }}>▶</button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 38 }}>{scramble.icon}</span>
                <div className={`spell-slots${scrWrong ? ' no' : ''}`}>
                  {scramble.answer.split('').map((_, idx) => {
                    const ch = scrPicked[idx] !== undefined ? scramble.letters[scrPicked[idx]] : '';
                    return (
                      <span key={idx} className={`spell-slot${ch ? ' filled' : ''}`}>
                        {ch}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="spell-bank">
                {scramble.letters.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={scrPicked.includes(idx) || scrOk}
                    className={`spell-tile${scrPicked.includes(idx) ? ' used' : ''}`}
                    onClick={() => pickScrambleTile(idx)}
                  >
                    {ch}
                  </button>
                ))}
              </div>
              {scrOk && (
                <button type="button" className="go" style={{ minHeight: 36, fontSize: 15 }} onClick={() => { sfx.tap(); setScrIdx((i) => (i + 1) % WORD_SCRAMBLES_5AP.length); setScrPicked([]); setScrOk(false); }}>
                  Next Word →
                </button>
              )}
            </div>
          )}

          {/* 4. MEMORY CARDS */}
          {tab === 'memory' && (
            <div className="fg5-center">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  type="button"
                  className={`practice-unit-pill${memSetIdx === 0 ? ' cur' : ''}`}
                  onClick={() => {
                    sfx.tap();
                    setMemSetIdx(0);
                    setMemFlipped([]);
                    setMemMatched(new Set());
                    setMemRun((r) => r + 1);
                  }}
                >
                  Set 1 · Jobs
                </button>
                <button
                  type="button"
                  className={`practice-unit-pill${memSetIdx === 1 ? ' cur' : ''}`}
                  onClick={() => {
                    sfx.tap();
                    setMemSetIdx(1);
                    setMemFlipped([]);
                    setMemMatched(new Set());
                    setMemRun((r) => r + 1);
                  }}
                >
                  Set 2 · Hobbies
                </button>
              </div>
              <div className="fg5-mem-grid">
                {memCards.map((c) => {
                  const open = memFlipped.includes(c.id) || memMatched.has(c.word);
                  const matched = memMatched.has(c.word);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={matched}
                      className={`mem-card fg5-mcard${open ? ' open' : ''}${matched ? ' ok' : ''}`}
                      onClick={() => flipMemCard(c.id)}
                    >
                      {open ? (
                        c.kind === 'pic' ? (
                          <span style={{ fontSize: 28 }}>{c.label}</span>
                        ) : (
                          <span style={{ fontSize: 13.5, fontWeight: 800 }}>{c.label}</span>
                        )
                      ) : (
                        <span style={{ fontSize: 22 }}>❓</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. TOWN MAP */}
          {tab === 'townmap' && (
            <div className="fg5-map-wrap">
              <div className="fg5-mission-bar">
                <button type="button" className="rb blue prac5-spk" onClick={() => speak(mission.clue)} aria-label="Listen">
                  <SpeakerIcon size={18} waves={2} />
                </button>
                <span className="fg5-mission-txt">
                  <b>Mission {mapIdx + 1}/9:</b> {mission.clue}
                </span>
                {mapOk ? (
                  <button
                    type="button"
                    className="go"
                    style={{ minHeight: 32, padding: '2px 12px', fontSize: 13.5 }}
                    onClick={() => {
                      sfx.tap();
                      setMapIdx((i) => (i + 1) % TOWN_MAP_MISSIONS_5AP.length);
                      setMapOk(null);
                    }}
                  >
                    Next →
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button type="button" className="fg5-mini-btn" onClick={() => { setMapIdx((i) => (i - 1 + 9) % 9); setMapOk(null); }}>◀</button>
                    <button type="button" className="fg5-mini-btn" onClick={() => { setMapIdx((i) => (i + 1) % 9); setMapOk(null); }}>▶</button>
                  </div>
                )}
              </div>

              <div className="fg5-town-grid">
                {TOWN_MAP_GRID_5AP.flat().map((cell, idx) => {
                  const isRoad = cell.includes('═') || cell.includes('║') || cell.includes('Road');
                  const place = extractPlaceName(cell);
                  const isOk = mapOk && place === mapOk.toLowerCase();
                  const isNo = mapWrong && place === mapWrong;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isRoad}
                      className={`fg5-town-cell${isRoad ? ' road' : ' bld'}${isOk ? ' ok' : ''}${isNo ? ' no' : ''}`}
                      onClick={() => pickMapCell(cell)}
                    >
                      {cell}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="practice-foot">
          <MascotGuideBar
            speaker={activeSpeaker}
            mood={mascotMood}
            en={feedback.en}
            ar={feedback.ar}
            reactionKey={mascotSeq}
            onTapGirl={() => presentGameSpeaker('girl')}
            onTapBoy={() => presentGameSpeaker('boy')}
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
