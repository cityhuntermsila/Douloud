import { LEVELS } from '../data/curriculum';

const LEVEL_STORAGE_KEY = 'english5ap-fair';
const PRACTICE_STORAGE_KEY = 'english5ap-fair-practice';
const PRONUN_STORAGE_KEY = 'english5ap-fair-pronun';
const FUN_GAMES_STORAGE_KEY = 'english5ap-fair-fungames';
const SITUATIONS_STORAGE_KEY = 'english5ap-fair-situations';
const WRITING_STORAGE_KEY = 'english5ap-fair-writing';

export function loadLevelProgress(): number[] {
  const fallback = Array(LEVELS.length).fill(0);
  try {
    const raw = localStorage.getItem(LEVEL_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === LEVELS.length) {
      return parsed.map((n) => Math.max(0, Math.min(3, Number(n) || 0)));
    }
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export function saveLevelProgress(progress: number[]) {
  try {
    localStorage.setItem(LEVEL_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

function loadStarMap(key: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const clean: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed)) {
        const stars = Math.max(0, Math.min(3, Number(v) || 0));
        if (stars > 0) clean[k] = stars;
      }
      return clean;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

function saveStarMap(key: string, progress: Record<string, number>) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

export function loadPracticeProgress(): Record<string, number> {
  return loadStarMap(PRACTICE_STORAGE_KEY);
}

export function savePracticeProgress(progress: Record<string, number>) {
  saveStarMap(PRACTICE_STORAGE_KEY, progress);
}

export function loadPronunciationProgress(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(PRONUN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const clean: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (v) clean[k] = true;
      }
      return clean;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function savePronunciationProgress(progress: Record<string, boolean>) {
  try {
    localStorage.setItem(PRONUN_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

export function loadFunGamesProgress(): Record<string, number> {
  return loadStarMap(FUN_GAMES_STORAGE_KEY);
}

export function saveFunGamesProgress(progress: Record<string, number>) {
  saveStarMap(FUN_GAMES_STORAGE_KEY, progress);
}

export function loadSituationsProgress(): Record<string, number> {
  return loadStarMap(SITUATIONS_STORAGE_KEY);
}

export function saveSituationsProgress(progress: Record<string, number>) {
  saveStarMap(SITUATIONS_STORAGE_KEY, progress);
}

export function loadWritingProgress(): Record<string, number> {
  return loadStarMap(WRITING_STORAGE_KEY);
}

export function saveWritingProgress(progress: Record<string, number>) {
  saveStarMap(WRITING_STORAGE_KEY, progress);
}
