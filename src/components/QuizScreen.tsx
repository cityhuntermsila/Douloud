import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DAYS,
  DAYS_AR,
  LevelConfig,
  QUIZ_PROMPTS,
  QuestionType,
  VocabItem,
  randomPick,
  shuffle,
} from '../data/curriculum';
import { useCompanion } from '../utils/companion';
import { isAudioMuted, isSpeechAvailable, sfx, speak } from '../utils/audio';
import { CharacterMascot, MascotMood } from './CharacterMascot';
import { EmojiArtwork, ItemVisual, SpeakerIcon } from './FairSprites';
import { CompanionSwitchCorner } from './MascotGuideBar';

interface QuizOption {
  o?: VocabItem;
  t?: string;
  isLetter?: boolean;
}

interface QuizQuestion {
  type: QuestionType;
  tg?: VocabItem;
  q?: string;
  p?: [string, string];
  say?: string | null;
  opts: QuizOption[];
  ans: number;
  one?: boolean;
  sayAns?: string;
}

interface QuizScreenProps {
  level: LevelConfig;
  runKey: number;
  onFinish: (errors: number, totalQuestions: number) => void;
}

function buildQuestion(typeInput: QuestionType, level: LevelConfig, seen: Set<string>): QuizQuestion {
  let type = typeInput;
  if (type === 'listen' && (!isSpeechAvailable || isAudioMuted())) type = 'read';
  if (type === 'chat' && !level.chat) type = 'pic';

  const pool = randomPick(level.pools);
  const pick3 = <T,>(arr: readonly T[], target: T): T[] =>
    shuffle([target, ...shuffle(arr.filter((x) => x !== target)).slice(0, 2)]);

  if (type === 'chat' && level.chat) {
    const fresh = level.chat.filter((x) => !seen.has('c:' + x[0]));
    const pair = randomPick(fresh.length ? fresh : level.chat);
    seen.add('c:' + pair[0]);
    const others = shuffle(level.chat.filter((x) => x !== pair))
      .slice(0, 2)
      .map((x) => x[1]);
    const opts = shuffle([pair[1], ...others]);
    return {
      type,
      say: pair[0],
      q: pair[0],
      opts: opts.map((t) => ({ t })),
      ans: opts.indexOf(pair[1]),
      one: true,
    };
  }

  if (type === 'days') {
    const idxs = [0, 1, 2, 3, 4, 5].filter((i) => !seen.has('d:' + i));
    const idx = randomPick(idxs.length ? idxs : [0, 1, 2, 3, 4, 5]);
    seen.add('d:' + idx);
    const ansDay = DAYS[idx + 1];
    const opts = pick3(
      DAYS.filter((d) => d !== DAYS[idx]),
      ansDay
    );
    return {
      type,
      q: `📅 ${DAYS[idx]} ➜ ?`,
      p: [
        `What day comes after ${DAYS[idx]}?`,
        `ما اليوم الذي يأتي بعد ${DAYS_AR[idx]}؟`,
      ],
      say: `What day comes after ${DAYS[idx]}?`,
      opts: opts.map((t) => ({ t })),
      ans: opts.indexOf(ansDay),
      one: true,
      sayAns: ansDay,
    };
  }

  if (type === 'letter') {
    const eligible = pool.filter((o) => /^[a-z]/.test(o.w));
    if (eligible.length) {
      const fresh = eligible.filter((o) => !seen.has('w:' + o.w));
      const tg = randomPick(fresh.length ? fresh : eligible);
      seen.add('w:' + tg.w);
      const first = tg.w[0];
      const distractors = shuffle(
        'abcdefghijklmnoprstw'.split('').filter((c) => c !== first)
      ).slice(0, 2);
      const opts = shuffle([first, ...distractors]);
      return {
        type,
        tg,
        opts: opts.map((t) => ({ t, isLetter: true })),
        ans: opts.indexOf(first),
        sayAns: tg.w,
      };
    }
    type = 'pic';
  }

  const fresh = pool.filter((o) => !seen.has('w:' + o.w));
  const tg = randomPick(fresh.length ? fresh : pool);
  seen.add('w:' + tg.w);
  const opts = pick3(pool, tg);

  if (type === 'listen' || type === 'read') {
    return {
      type,
      tg,
      say: type === 'listen' ? tg.w : null,
      opts: opts.map((o) => ({ o })),
      ans: opts.indexOf(tg),
      sayAns: tg.w,
    };
  }

  return {
    type: 'pic',
    tg,
    opts: opts.map((o) => ({ t: o.w })),
    ans: opts.indexOf(tg),
    sayAns: tg.w,
  };
}

const PRAISE = ['Well done!', 'Great!', 'Excellent!', 'Super!'];

export const QuizScreen: React.FC<QuizScreenProps> = ({ level, runKey, onFinish }) => {
  const questions = useMemo<QuizQuestion[]>(() => {
    const seen = new Set<string>();
    const list: QuizQuestion[] = [];
    for (let k = 0; k < level.n; k++) {
      list.push(buildQuestion(level.t[k % level.t.length], level, seen));
    }
    return shuffle(list);
    // runKey forces a freshly generated quiz on Play Again
  }, [level, runKey]);

  const [companion] = useCompanion();
  const [qi, setQi] = useState(0);
  const [locked, setLocked] = useState(false);
  const [wrongOpts, setWrongOpts] = useState<Set<number>>(() => new Set());
  const [correctOpt, setCorrectOpt] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<[string, string] | null>(null);
  const [mascotState, setMascotState] = useState<{ mood: MascotMood; seq: number }>({
    mood: 'idle',
    seq: 0,
  });

  const errorsRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  // Reset on new quiz run
  useEffect(() => {
    clearTimers();
    errorsRef.current = 0;
    setQi(0);
    setLocked(false);
    setWrongOpts(new Set());
    setCorrectOpt(null);
    setFeedback(null);
    setMascotState({ mood: 'idle', seq: 0 });
    return clearTimers;
  }, [questions, clearTimers]);

  const q = questions[qi];

  // Auto-speak prompt for listening/chat/days questions
  useEffect(() => {
    clearTimers();
    setLocked(false);
    setWrongOpts(new Set());
    setCorrectOpt(null);
    setFeedback(null);
    const defaultMood: MascotMood =
      q?.type === 'listen' || q?.type === 'chat'
        ? 'listening'
        : q?.type === 'letter' || q?.type === 'days'
          ? 'thinking'
          : 'idle';
    setMascotState((prev) => ({ mood: defaultMood, seq: prev.seq }));
    if (q?.say) {
      schedule(() => speak(q.say), 350);
    }
    return clearTimers;
  }, [qi, q, clearTimers, schedule]);

  const pickOption = useCallback(
    (k: number) => {
      if (!q || locked || wrongOpts.has(k)) return;
      if (k === q.ans) {
        setLocked(true);
        setCorrectOpt(k);
        sfx.ok();
        setMascotState((prev) => ({ mood: 'celebrate', seq: prev.seq + 1 }));
        setFeedback([randomPick(PRAISE), 'أحسنت!']);
        const spokenAns = q.sayAns || q.opts[q.ans]?.t;
        schedule(() => speak(spokenAns), 200);
        schedule(() => {
          if (qi + 1 < questions.length) {
            setQi((prev) => prev + 1);
          } else {
            onFinish(errorsRef.current, questions.length);
          }
        }, q.one ? 1700 : 1250);
      } else {
        errorsRef.current += 1;
        setWrongOpts((prev) => {
          const next = new Set(prev);
          next.add(k);
          return next;
        });
        sfx.no();
        setMascotState((prev) => ({ mood: 'encourage', seq: prev.seq + 1 }));
        setFeedback(['Try again!', 'حاول مرة أخرى!']);
        schedule(() => {
          setMascotState((prev) =>
            prev.mood === 'encourage' ? { mood: 'thinking', seq: prev.seq } : prev
          );
        }, 1200);
      }
    },
    [q, locked, wrongOpts, qi, questions.length, onFinish, schedule]
  );

  // Keyboard shortcuts: 1, 2, 3 to choose; Space / R to replay speech
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        pickOption(Number(e.key) - 1);
      } else if ((e.key === ' ' || e.key === 'r' || e.key === 'R') && q?.say) {
        e.preventDefault();
        speak(q.say);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pickOption, q]);

  if (!q) return null;

  const defaultPrompt =
    q.p || QUIZ_PROMPTS[q.type === 'days' ? 'chat' : q.type];
  const activePrompt = feedback || defaultPrompt;
  const progressPct = (qi / questions.length) * 100;

  return (
    <section className="scr" aria-label="Questions">
      <div
        className="top quiz-top"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          width: '100%',
          maxWidth: 540,
          padding: '0 16px',
        }}
      >
        <div
          className="bar"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={qi}
        >
          <i style={{ width: `${progressPct}%` }} />
        </div>
        <span
          className="fair-caption tabular-nums"
          style={{ fontSize: 17, whiteSpace: 'nowrap', padding: '2px 12px' }}
        >
          {qi + 1} / {questions.length}
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: '6px 16px 8px',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
          flex: 'none',
        }}
      >
        <button
          type="button"
          className="mascot-tap quiz-mascot"
          onClick={() => {
            if (q.say) {
              speak(q.say);
            } else {
              sfx.greet();
            }
            setMascotState((prev) => ({
              mood: prev.mood === 'celebrate' ? 'celebrate' : 'wave',
              seq: prev.seq + 1,
            }));
          }}
          aria-label={q.say ? 'Tap mascot to hear again' : 'Tap mascot for cheer'}
        >
          <CharacterMascot
            character={companion}
            mood={mascotState.mood}
            look="right"
            autoLipSync
            reactionKey={mascotState.seq}
            interactive
            height="clamp(94px, 16dvh, 134px)"
          />
        </button>
        <div className="bubble" aria-live="polite">
          {activePrompt[0]}
          <small className="ar">{activePrompt[1]}</small>
        </div>
      </div>

      <div className="panel" style={{ gap: 14 }}>
        <div className="show">
          {q.type === 'listen' && (
            <button
              className="say"
              type="button"
              onClick={() => speak(q.say)}
              aria-label="Listen again"
            >
              <SpeakerIcon size={44} />
            </button>
          )}

          {q.type === 'read' && q.tg && <span className="word">{q.tg.w}</span>}

          {q.type === 'pic' && q.tg && <ItemVisual item={q.tg} size={76} />}

          {q.type === 'letter' && q.tg && (
            <>
              <ItemVisual item={q.tg} size={58} />
              <span className="gap">
                <b>{q.tg.w[0]}</b>
                {q.tg.w.slice(1)}
              </span>
            </>
          )}

          {(q.type === 'chat' || q.type === 'days') && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span className="q2" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {q.type === 'days' && <EmojiArtwork emojis="📅" size={26} />}
                {q.type === 'days' ? (q.q || '').replace(/^📅\s*/, '') : q.q || ''}
              </span>
              <button
                className="say"
                type="button"
                onClick={() => speak(q.say)}
                aria-label="Listen again"
                style={{ width: 52, height: 52, borderWidth: 3.5 }}
              >
                <SpeakerIcon size={28} />
              </button>
            </div>
          )}
        </div>

        <div className={`opts${q.one ? ' one' : ''}`}>
          {q.opts.map((opt, k) => {
            const isOk = correctOpt === k;
            const isNo = wrongOpts.has(k);
            return (
              <button
                key={k}
                className={`op${opt.isLetter ? ' let' : ''}${isOk ? ' ok' : ''}${isNo ? ' no' : ''}`}
                type="button"
                aria-label={opt.o ? opt.o.w : undefined}
                onClick={() => pickOption(k)}
              >
                <span className="kb" aria-hidden="true">
                  {k + 1}
                </span>
                {opt.o ? <ItemVisual item={opt.o} size={50} /> : opt.t}
              </button>
            );
          })}
        </div>
      </div>

      <CompanionSwitchCorner />
    </section>
  );
};
