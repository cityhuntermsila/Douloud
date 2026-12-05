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
  { show: '👷🩺🏫', c1: '#f4866b', d: '#c8422e', x: 13, y: 69 },
  { show: '🎨⚽📅', c1: '#ffd066', d: '#d48216', x: 19, y: 34 },
  { show: '🏙️🏥📮', c1: '#d98be6', d: '#8a3fa8', x: 34, y: 42 },
  { show: '🚦🌉🗺️', c1: '#65d1f5', d: '#1986b5', x: 34, y: 78 },
  { show: '🏖️⛰️☀️', c1: '#59c7ea', d: '#187ca8', x: 54, y: 84 },
  { show: '✈️🚂🌍', c1: '#ffbe47', d: '#d47412', x: 69, y: 56 },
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
    c1: '#52d6b6',
    d: '#1c8c7c',
    pools: ALL_POOLS,
    chat: ALL_CHATS,
    t: ['listen', 'pic', 'read', 'chat', 'days', 'chat'],
    n: 10,
    x: 83,
    y: 28,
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

// Path segments aligned to the 1344x768 isometric amusement park walkways
export const MAP_SEGMENTS: string[] = [
  'M 64 590 C 96 565 118 548 148 530',
  'M 148 530 C 175 435 205 335 255 261',
  'M 255 261 C 335 255 395 288 457 323',
  'M 457 323 C 512 415 480 515 457 599',
  'M 457 599 C 545 642 635 660 726 645',
  'M 726 645 C 835 615 895 520 927 430',
  'M 927 430 C 1020 385 1075 300 1115 215',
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
