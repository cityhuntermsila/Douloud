import { LESSONS_5AP } from './workbook5ap';

export interface VocabItem {
  w: string;
  p?: string;
  c?: string;
  n?: string;
  day?: boolean;
}

export type ChatPair = [string, string];

export type QuestionType = 'listen' | 'pic' | 'read' | 'letter' | 'chat' | 'days';

export interface LevelConfig {
  name: string;
  ar: string;
  show?: string;
  c1?: string;
  d?: string;
  pools: VocabItem[][];
  chat?: ChatPair[];
  t: QuestionType[];
  n: number;
  x?: number;
  y?: number;
  fun?: boolean;
}

export const DAYS: string[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const DAYS_AR: string[] = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
];

const LESSON_PINS = [
  { show: '👷🩺🏫', c1: '#ff7e5f', d: '#c23b26', x: 13, y: 69 },
  { show: '🎨⚽📅', c1: '#ffb84d', d: '#c9740c', x: 20, y: 39 },
  { show: '🏙️🏥📮', c1: '#b56fe8', d: '#7632a8', x: 39, y: 45 },
  { show: '🚦🌉🗺️', c1: '#38bdf8', d: '#0e7490', x: 37, y: 74 },
  { show: '🏖️⛰️☀️', c1: '#2dd4bf', d: '#0f766e', x: 57, y: 80 },
  { show: '✈️🚂🌍', c1: '#f59e0b', d: '#b45309', x: 71, y: 53 },
];

const toVocab = (items: Array<{ icon: string; w: string }>): VocabItem[] =>
  items.map((it) => ({ w: it.w, p: it.icon }));

// Build chat Q&A pairs for each lesson's keySentences
const LESSON_CHATS: ChatPair[][] = LESSONS_5AP.map((lesson) => {
  const pairs: ChatPair[] = [];
  for (let i = 0; i < lesson.keySentences.length - 1; i++) {
    const q = lesson.keySentences[i].en;
    const a = lesson.keySentences[i + 1].en;
    if (q.includes('?')) {
      pairs.push([q, a]);
    }
  }
  return pairs;
});

const ALL_POOLS: VocabItem[][] = LESSONS_5AP.map((l) => [
  ...toVocab(l.words),
  ...toVocab(l.subWords.filter((s) => !/^\d+$/.test(s.icon))),
]);

const ALL_CHATS: ChatPair[] = LESSON_CHATS.flat();

export const LEVELS: LevelConfig[] = [
  ...LESSONS_5AP.map((lesson, i) => {
    const pin = LESSON_PINS[i];
    const mainPool = toVocab(lesson.words);
    const subPool = toVocab(lesson.subWords);
    const questionTypes: QuestionType[] =
      i === 1
        ? ['listen', 'pic', 'chat', 'days', 'read']
        : ['listen', 'pic', 'chat', 'read', 'listen', 'chat'];
    return {
      name: lesson.title,
      ar: lesson.ar,
      show: pin.show,
      c1: pin.c1,
      d: pin.d,
      pools: [mainPool, ...(subPool.length >= 4 && i !== 1 ? [subPool] : [])],
      chat: LESSON_CHATS[i],
      t: questionTypes,
      n: 8,
      x: pin.x,
      y: pin.y,
    };
  }),
  {
    name: '5AP Grand Challenge',
    ar: 'التحدي الكبير · جميع الدروس',
    show: '⭐🏆⭐',
    c1: '#facc15',
    d: '#b45309',
    pools: ALL_POOLS,
    chat: ALL_CHATS,
    t: ['listen', 'pic', 'read', 'chat', 'days', 'chat'],
    n: 10,
    x: 85,
    y: 29,
  },
];

export const FUN_LEVEL: LevelConfig = {
  name: '5AP Quick Quiz',
  ar: 'اختبار سريع · السنة الخامسة',
  pools: ALL_POOLS,
  chat: ALL_CHATS,
  t: ['listen', 'pic', 'chat', 'read', 'days', 'chat'],
  n: 8,
  fun: true,
};

export const QUIZ_PROMPTS: Record<Exclude<QuestionType, 'days'>, [string, string]> = {
  listen: ['Listen and choose.', 'استمع واختر الصورة'],
  read: ['Read and choose the picture.', 'اقرأ واختر الصورة'],
  pic: ['What is it?', 'ما هذا؟ اختر الكلمة'],
  letter: ["What's the first letter?", 'ما هو الحرف الأول؟'],
  chat: ['Choose the right answer.', 'اختر الجواب المناسب'],
};

// 6 smooth Bézier path segments aligned to the 16:9 (1600x900) Maqam Echahid / Algiers Bay map
export const MAP_SEGMENTS: string[] = [
  'M 208 621 C 220 515 260 420 320 351',
  'M 320 351 C 425 320 530 355 624 405',
  'M 624 405 C 675 495 655 590 592 666',
  'M 592 666 C 685 735 805 750 912 720',
  'M 912 720 C 1035 670 1105 585 1136 477',
  'M 1136 477 C 1225 415 1300 340 1360 261',
];

export function randomPick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
