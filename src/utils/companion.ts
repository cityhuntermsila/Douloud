import { useCallback, useEffect, useState } from 'react';
import type { SpeakerId } from '../data/activityIntros';

const STORAGE_KEY = 'douloud_companion';
const listeners = new Set<(next: SpeakerId) => void>();

export function hasChosenCompanion(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'girl' || val === 'boy';
  } catch {
    return false;
  }
}

export function getPreferredCompanion(): SpeakerId {
  if (typeof window === 'undefined') return 'girl';
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'boy' ? 'boy' : 'girl';
  } catch {
    return 'girl';
  }
}

export function setPreferredCompanion(next: SpeakerId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => {
    try {
      fn(next);
    } catch {
      // ignore listener errors
    }
  });
}

export function togglePreferredCompanion(): SpeakerId {
  const current = getPreferredCompanion();
  const next: SpeakerId = current === 'girl' ? 'boy' : 'girl';
  setPreferredCompanion(next);
  return next;
}

export function useCompanion(): [SpeakerId, (next: SpeakerId) => void, () => SpeakerId] {
  const [companion, setCompanionState] = useState<SpeakerId>(getPreferredCompanion);

  useEffect(() => {
    const handle = (next: SpeakerId) => setCompanionState(next);
    listeners.add(handle);
    return () => {
      listeners.delete(handle);
    };
  }, []);

  const setCompanion = useCallback((next: SpeakerId) => {
    setPreferredCompanion(next);
  }, []);

  const toggleCompanion = useCallback(() => {
    return togglePreferredCompanion();
  }, []);

  return [companion, setCompanion, toggleCompanion];
}
