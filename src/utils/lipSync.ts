export type VisemeId = 'rest' | 'ah' | 'eh' | 'oh' | 'oo' | 'ee' | 'fv' | 'ldt' | 'sch';

export const VISEME_LIST: readonly VisemeId[] = [
  'rest',
  'ah',
  'eh',
  'oh',
  'oo',
  'ee',
  'fv',
  'ldt',
  'sch',
];

export const VISEME_META: Record<VisemeId, { label: string; hint: string }> = {
  rest: { label: 'REST (M, B, P)', hint: 'Closed lips' },
  ah: { label: 'A / AH', hint: 'Open jaw' },
  eh: { label: 'E / EH', hint: 'Relaxed open smile' },
  oh: { label: 'O / OH', hint: 'Round open O' },
  oo: { label: 'U / OO', hint: 'Small rounded lips' },
  ee: { label: 'I / EE', hint: 'Wide smiling lips' },
  fv: { label: 'F / V', hint: 'Upper teeth on lip' },
  ldt: { label: 'L / D / T', hint: 'Tongue behind teeth' },
  sch: { label: 'S / CH / J', hint: 'Teeth close together' },
};

export interface VisemeEvent {
  viseme: VisemeId;
  charIndex: number;
  start: number; // normalized [0..1)
  end: number;   // normalized (0..1]
}

export interface VisemeTimeline {
  text: string;
  events: VisemeEvent[];
  totalWeight: number;
}

function isVowel(ch: string): boolean {
  return ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u' || ch === 'y';
}

/**
 * Converts an English phrase into a weighted phoneme-approximation viseme timeline.
 * Handles common digraphs, silent word-final 'e', and natural punctuation pauses.
 */
export function buildVisemeTimeline(rawText: string): VisemeTimeline {
  const text = (rawText || '').trim();
  const lower = text.toLowerCase();

  interface RawStep {
    viseme: VisemeId;
    charIndex: number;
    weight: number;
  }

  const steps: RawStep[] = [];
  let i = 0;

  while (i < lower.length) {
    const ch = lower[i];
    const next = lower[i + 1] || '';
    const next2 = lower[i + 2] || '';
    const tri = ch + next + next2;
    const di = ch + next;

    // Whitespace & punctuation pauses
    if (/\s/.test(ch)) {
      if (steps.length > 0 && steps[steps.length - 1].viseme !== 'rest') {
        steps.push({ viseme: 'rest', charIndex: i, weight: 0.7 });
      }
      i += 1;
      continue;
    }
    if (/[.,!?;:\-–—]/.test(ch)) {
      steps.push({ viseme: 'rest', charIndex: i, weight: ch === ',' || ch === ';' ? 1.5 : 2.1 });
      i += 1;
      continue;
    }
    if (!/[a-z]/.test(ch)) {
      i += 1;
      continue;
    }

    // Trigraphs
    if (tri === 'tch') {
      steps.push({ viseme: 'sch', charIndex: i, weight: 1.0 });
      i += 3;
      continue;
    }

    // Digraphs
    if (di === 'sh' || di === 'ch' || di === 'dg') {
      steps.push({ viseme: 'sch', charIndex: i, weight: 1.05 });
      i += 2;
      continue;
    }
    if (di === 'th') {
      steps.push({ viseme: 'ldt', charIndex: i, weight: 0.95 });
      i += 2;
      continue;
    }
    if (di === 'ph') {
      steps.push({ viseme: 'fv', charIndex: i, weight: 0.95 });
      i += 2;
      continue;
    }
    if (di === 'oo' || di === 'ou' || di === 'ew' || di === 'qu' || di === 'wh') {
      steps.push({ viseme: 'oo', charIndex: i, weight: 1.35 });
      i += 2;
      continue;
    }
    if (di === 'ee' || di === 'ea' || di === 'ie') {
      steps.push({ viseme: 'ee', charIndex: i, weight: 1.35 });
      i += 2;
      continue;
    }
    if (di === 'oa' || di === 'ow' || di === 'aw' || di === 'au') {
      steps.push({ viseme: 'oh', charIndex: i, weight: 1.35 });
      i += 2;
      continue;
    }
    if (di === 'ai' || di === 'ay' || di === 'ei') {
      steps.push({ viseme: 'eh', charIndex: i, weight: 1.25 });
      i += 2;
      continue;
    }
    if (di === 'ar') {
      steps.push({ viseme: 'ah', charIndex: i, weight: 1.45 });
      i += 2;
      continue;
    }

    // Collapse double consonants gracefully
    if (next === ch && !isVowel(ch)) {
      i += 1;
      continue;
    }

    // Single letters
    if (ch === 'm' || ch === 'b' || ch === 'p') {
      steps.push({ viseme: 'rest', charIndex: i, weight: 0.8 });
    } else if (ch === 'f' || ch === 'v') {
      steps.push({ viseme: 'fv', charIndex: i, weight: 0.85 });
    } else if (ch === 's' || ch === 'z' || ch === 'j' || ch === 'x') {
      steps.push({ viseme: 'sch', charIndex: i, weight: 0.9 });
    } else if (ch === 'c' || ch === 'g') {
      const isSoft = next === 'e' || next === 'i' || next === 'y';
      steps.push({ viseme: isSoft ? 'sch' : 'ldt', charIndex: i, weight: 0.8 });
    } else if (ch === 'l' || ch === 'd' || ch === 't' || ch === 'n' || ch === 'r' || ch === 'k' || ch === 'h') {
      steps.push({ viseme: 'ldt', charIndex: i, weight: 0.72 });
    } else if (ch === 'a') {
      steps.push({ viseme: 'ah', charIndex: i, weight: 1.35 });
    } else if (ch === 'e') {
      // Skip silent word-final 'e' when preceded by a consonant inside a word of length >= 3
      const atWordEnd = !/[a-z]/.test(next);
      const prev = i > 0 ? lower[i - 1] : '';
      const wordHasEarlierVowel =
        i >= 2 && (isVowel(lower[i - 2]) || (i >= 3 && isVowel(lower[i - 3])));
      if (atWordEnd && prev && !isVowel(prev) && wordHasEarlierVowel) {
        i += 1;
        continue;
      }
      steps.push({ viseme: 'eh', charIndex: i, weight: 1.15 });
    } else if (ch === 'i' || ch === 'y') {
      steps.push({ viseme: 'ee', charIndex: i, weight: 1.2 });
    } else if (ch === 'o') {
      steps.push({ viseme: 'oh', charIndex: i, weight: 1.3 });
    } else if (ch === 'u' || ch === 'w') {
      steps.push({ viseme: 'oo', charIndex: i, weight: 1.2 });
    }

    i += 1;
  }

  if (steps.length === 0) {
    return { text, events: [{ viseme: 'rest', charIndex: 0, start: 0, end: 1 }], totalWeight: 1 };
  }

  // Merge consecutive identical visemes to avoid jitter
  const merged: RawStep[] = [];
  for (const st of steps) {
    const last = merged[merged.length - 1];
    if (last && last.viseme === st.viseme) {
      last.weight += st.weight * 0.85;
    } else {
      merged.push({ ...st });
    }
  }

  const totalWeight = merged.reduce((sum, s) => sum + s.weight, 0) || 1;
  let cursor = 0;
  const events: VisemeEvent[] = merged.map((s) => {
    const start = cursor / totalWeight;
    cursor += s.weight;
    const end = cursor / totalWeight;
    return { viseme: s.viseme, charIndex: s.charIndex, start, end };
  });

  return { text, events, totalWeight };
}

export function sampleVisemeAtProgress(timeline: VisemeTimeline | null, progress01: number): VisemeId {
  if (!timeline || timeline.events.length === 0) return 'rest';
  if (progress01 <= 0) return timeline.events[0].viseme;
  if (progress01 >= 1) return 'rest';

  const events = timeline.events;
  for (let i = 0; i < events.length; i++) {
    if (progress01 < events[i].end) {
      return events[i].viseme;
    }
  }
  return 'rest';
}

export function sampleVisemeAtCharIndex(timeline: VisemeTimeline | null, charIndex: number): VisemeId {
  if (!timeline || timeline.events.length === 0) return 'rest';
  const events = timeline.events;
  let best = events[0].viseme;
  for (let i = 0; i < events.length; i++) {
    if (events[i].charIndex <= charIndex) {
      best = events[i].viseme;
    } else {
      break;
    }
  }
  return best;
}
