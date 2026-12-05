import { Capacitor } from '@capacitor/core';
import { SpeechRecognition as NativeSpeechRecognition } from '@capacitor-community/speech-recognition';

interface WebSpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

function getWebSpeechCtor(): (new () => WebSpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => WebSpeechRecognitionLike;
    webkitSpeechRecognition?: new () => WebSpeechRecognitionLike;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function isVoiceRecognitionAvailable(): boolean {
  if (Capacitor.isNativePlatform()) return true;
  return getWebSpeechCtor() !== null;
}

export interface ListenCallbacks {
  onResult: (alternatives: string[]) => void;
  onError: (kind: 'permission' | 'no-speech' | 'unavailable' | 'other') => void;
  onEnd: () => void;
}

export interface ActiveListener {
  stop: () => void;
}

/**
 * Starts English speech recognition across BOTH:
 * - Native Android / iOS (via @capacitor-community/speech-recognition)
 * - Desktop & Mobile Web browsers (via Web Speech API)
 */
export function startEnglishRecognition(callbacks: ListenCallbacks): ActiveListener {
  let cancelled = false;

  if (Capacitor.isNativePlatform()) {
    void (async () => {
      try {
        const { available } = await NativeSpeechRecognition.available();
        if (cancelled) return;
        if (!available) {
          callbacks.onError('unavailable');
          callbacks.onEnd();
          return;
        }

        const perms = await NativeSpeechRecognition.checkPermissions();
        if (cancelled) return;
        if (perms.speechRecognition !== 'granted') {
          const requested = await NativeSpeechRecognition.requestPermissions();
          if (cancelled) return;
          if (requested.speechRecognition !== 'granted') {
            callbacks.onError('permission');
            callbacks.onEnd();
            return;
          }
        }

        const result = await NativeSpeechRecognition.start({
          language: 'en-US',
          maxResults: 5,
          prompt: 'Say the English word',
          partialResults: false,
          popup: false,
        });
        if (cancelled) return;

        const matches = result?.matches || [];
        if (matches.length > 0) {
          callbacks.onResult(matches);
        } else {
          callbacks.onError('no-speech');
        }
        callbacks.onEnd();
      } catch (err) {
        if (cancelled) return;
        const msg = String(err || '').toLowerCase();
        if (msg.includes('permission') || msg.includes('denied')) {
          callbacks.onError('permission');
        } else if (msg.includes('match') || msg.includes('no speech') || msg.includes('timeout')) {
          callbacks.onError('no-speech');
        } else {
          callbacks.onError('other');
        }
        callbacks.onEnd();
      }
    })();

    return {
      stop() {
        cancelled = true;
        NativeSpeechRecognition.stop().catch(() => {});
      },
    };
  }

  // Web Speech API path
  const Ctor = getWebSpeechCtor();
  if (!Ctor) {
    callbacks.onError('unavailable');
    callbacks.onEnd();
    return { stop() {} };
  }

  try {
    const rec = new Ctor();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    rec.continuous = false;

    rec.onresult = (event) => {
      if (cancelled) return;
      const alternatives: string[] = [];
      const first = event.results[0];
      if (first) {
        for (let i = 0; i < first.length; i++) {
          alternatives.push(first[i].transcript);
        }
      }
      if (alternatives.length > 0) {
        callbacks.onResult(alternatives);
      } else {
        callbacks.onError('no-speech');
      }
    };

    rec.onerror = (e) => {
      if (cancelled) return;
      const code = e?.error || '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        callbacks.onError('permission');
      } else if (code === 'no-speech' || code === 'audio-capture') {
        callbacks.onError('no-speech');
      } else {
        callbacks.onError('other');
      }
    };

    rec.onend = () => {
      if (!cancelled) callbacks.onEnd();
    };

    rec.start();

    return {
      stop() {
        cancelled = true;
        try {
          rec.abort();
        } catch {
          // ignore
        }
      },
    };
  } catch {
    callbacks.onError('other');
    callbacks.onEnd();
    return { stop() {} };
  }
}
