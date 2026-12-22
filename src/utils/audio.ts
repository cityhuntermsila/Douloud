import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { OFFLINE_AUDIO_MAP } from './offlineAudioMap';
import {
  buildVisemeTimeline,
  sampleVisemeAtCharIndex,
  sampleVisemeAtProgress,
  VisemeId,
  VisemeTimeline,
} from './lipSync';

export interface SpeechSyncState {
  speaking: boolean;
  pulse: number;
  viseme: VisemeId;
  progress: number;
  speaker?: 'girl' | 'boy';
  text: string;
}

let mutedState = false;
let audioCtx: AudioContext | null = null;
let sharedAudioEl: HTMLAudioElement | null = null;
let speakingState = false;
let speechPulse = 0;
let currentViseme: VisemeId = 'rest';
let currentProgress = 0;
let currentSpeaker: 'girl' | 'boy' | undefined = undefined;
let currentText = '';
let activeTimeline: VisemeTimeline | null = null;
let activeStartedAt = 0;
let activeEstimatedMs = 1400;
let activeMode: 'none' | 'audio' | 'webspeech' | 'native' = 'none';
let lastPulseAt = 0;
let speechFallbackTimer: number | null = null;
let speechRafId: number | null = null;
let activePlayToken = 0;

type SpeechListener = (speaking: boolean, pulse: number, sync?: SpeechSyncState) => void;
const speechListeners = new Set<SpeechListener>();

function normalizeKey(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function getSpeechSyncState(): SpeechSyncState {
  return {
    speaking: speakingState,
    pulse: speechPulse,
    viseme: currentViseme,
    progress: currentProgress,
    speaker: currentSpeaker,
    text: currentText,
  };
}

function emitSpeechState() {
  const snapshot = getSpeechSyncState();
  speechListeners.forEach((listener) => {
    try {
      listener(snapshot.speaking, snapshot.pulse, snapshot);
    } catch {
      // Ignore listener errors
    }
  });
}

function clearSpeechTimers() {
  if (speechFallbackTimer !== null) {
    window.clearTimeout(speechFallbackTimer);
    speechFallbackTimer = null;
  }
  if (speechRafId !== null) {
    window.cancelAnimationFrame(speechRafId);
    speechRafId = null;
  }
}

function startLipSyncLoop(token: number) {
  const tick = (now: number) => {
    if (!speakingState || token !== activePlayToken) {
      speechRafId = null;
      return;
    }

    let progress = currentProgress;
    if (activeMode === 'audio' && sharedAudioEl && isFinite(sharedAudioEl.duration) && sharedAudioEl.duration > 0) {
      const leadTrim = Math.min(0.06, sharedAudioEl.duration * 0.04);
      const tailTrim = Math.min(0.08, sharedAudioEl.duration * 0.06);
      const span = Math.max(0.1, sharedAudioEl.duration - leadTrim - tailTrim);
      progress = Math.max(0, Math.min(1, (sharedAudioEl.currentTime - leadTrim) / span));
    } else {
      const elapsed = Math.max(0, performance.now() - activeStartedAt);
      progress = Math.max(0, Math.min(1, elapsed / Math.max(250, activeEstimatedMs)));
    }

    const nextViseme = sampleVisemeAtProgress(activeTimeline, progress);
    const pulseDue = now - lastPulseAt >= 135;
    if (nextViseme !== currentViseme || pulseDue) {
      currentViseme = nextViseme;
      currentProgress = progress;
      if (pulseDue) {
        speechPulse += 1;
        lastPulseAt = now;
      }
      emitSpeechState();
    } else {
      currentProgress = progress;
    }

    speechRafId = window.requestAnimationFrame(tick);
  };

  speechRafId = window.requestAnimationFrame(tick);
}

function setSpeaking(
  active: boolean,
  estimatedDurationMs = 1400,
  options?: {
    text?: string;
    speaker?: 'girl' | 'boy';
    mode?: 'audio' | 'webspeech' | 'native';
    token?: number;
  }
) {
  if (typeof window === 'undefined') return;
  clearSpeechTimers();
  speakingState = active;

  if (active) {
    const token = options?.token ?? activePlayToken;
    activeEstimatedMs = estimatedDurationMs;
    activeStartedAt = performance.now();
    lastPulseAt = activeStartedAt;
    if (options?.mode) activeMode = options.mode;
    if (options?.text !== undefined) {
      currentText = options.text;
      activeTimeline = buildVisemeTimeline(options.text);
    }
    if (options?.speaker !== undefined || options?.text !== undefined) {
      currentSpeaker = options?.speaker;
    }
    currentProgress = 0;
    currentViseme = sampleVisemeAtProgress(activeTimeline, 0);
    speechPulse += 1;
    emitSpeechState();

    startLipSyncLoop(token);
    speechFallbackTimer = window.setTimeout(() => {
      if (token === activePlayToken) {
        setSpeaking(false);
      }
    }, estimatedDurationMs);
  } else {
    activeMode = 'none';
    activeTimeline = null;
    currentViseme = 'rest';
    currentProgress = 0;
    currentSpeaker = undefined;
    currentText = '';
    emitSpeechState();
  }
}

export function subscribeSpeech(listener: SpeechListener): () => void {
  speechListeners.add(listener);
  const snapshot = getSpeechSyncState();
  listener(snapshot.speaking, snapshot.pulse, snapshot);
  return () => {
    speechListeners.delete(listener);
  };
}

export function isSpeaking(): boolean {
  return speakingState;
}

// Always true because 340+ offline English MP3 clips + native Android TTS are bundled!
export const isSpeechAvailable = true;

const hasWebSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
let englishVoice: SpeechSynthesisVoice | null = null;

function pickVoice() {
  if (!hasWebSpeech) return;
  try {
    const voices = window.speechSynthesis.getVoices();
    englishVoice =
      voices.find((v) => /^en[-_]GB/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null;
  } catch {
    // Ignore voice discovery errors on restricted browsers
  }
}

if (hasWebSpeech) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

function getOrCreateAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  return audioCtx;
}

function getOrCreateAudioEl(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
  }
  return sharedAudioEl;
}

// Unlock Web Audio + HTMLAudio on the first user gesture (required by Android WebView / iOS / Chrome)
function unlockAudioOnGesture() {
  try {
    const ctx = getOrCreateAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    getOrCreateAudioEl();
  } catch {
    // ignore
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
  window.addEventListener('touchstart', unlockAudioOnGesture, { passive: true });
  window.addEventListener('keydown', unlockAudioOnGesture, { passive: true });
}

export function setAudioMuted(nextMuted: boolean) {
  mutedState = nextMuted;
  if (mutedState) {
    stopSpeaking();
  }
}

export function isAudioMuted(): boolean {
  return mutedState;
}

export function stopSpeaking() {
  activePlayToken += 1;
  setSpeaking(false);

  if (sharedAudioEl) {
    try {
      sharedAudioEl.pause();
      sharedAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
  }

  if (Capacitor.isNativePlatform()) {
    TextToSpeech.stop().catch(() => {});
  }

  if (hasWebSpeech) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithWebFallback(
  trimmed: string,
  rate: number,
  token: number,
  estimatedMs: number,
  speaker?: 'girl' | 'boy'
) {
  if (!hasWebSpeech || token !== activePlayToken) {
    setSpeaking(false);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = englishVoice ? englishVoice.lang : 'en-GB';
    if (englishVoice) utterance.voice = englishVoice;
    utterance.rate = rate;
    utterance.pitch = speaker === 'girl' ? 1.12 : speaker === 'boy' ? 0.94 : 1.0;
    utterance.onstart = () => {
      if (token === activePlayToken) {
        setSpeaking(true, estimatedMs + 600, {
          text: trimmed,
          speaker,
          mode: 'webspeech',
          token,
        });
      }
    };
    utterance.onboundary = (evt) => {
      if (token === activePlayToken && speakingState) {
        if (typeof evt.charIndex === 'number' && activeTimeline) {
          currentViseme = sampleVisemeAtCharIndex(activeTimeline, evt.charIndex);
          currentProgress = Math.max(
            0,
            Math.min(1, evt.charIndex / Math.max(1, trimmed.length))
          );
        }
        speechPulse += 1;
        lastPulseAt = performance.now();
        emitSpeechState();
      }
    };
    utterance.onend = () => {
      if (token === activePlayToken) setSpeaking(false);
    };
    utterance.onerror = () => {
      if (token === activePlayToken) setSpeaking(false);
    };
    setSpeaking(true, estimatedMs, {
      text: trimmed,
      speaker,
      mode: 'webspeech',
      token,
    });
    window.speechSynthesis.speak(utterance);
  } catch {
    if (token === activePlayToken) setSpeaking(false);
  }
}

function speakWithNativeOrWebFallback(
  trimmed: string,
  rate: number,
  token: number,
  estimatedMs: number,
  speaker?: 'girl' | 'boy'
) {
  if (Capacitor.isNativePlatform()) {
    setSpeaking(true, estimatedMs + 600, {
      text: trimmed,
      speaker,
      mode: 'native',
      token,
    });
    TextToSpeech.speak({
      text: trimmed,
      lang: 'en-GB',
      rate: Math.max(0.5, Math.min(1.5, rate)),
      pitch: speaker === 'girl' ? 1.1 : speaker === 'boy' ? 0.95 : 1.0,
      volume: 1.0,
      category: 'ambient',
    })
      .then(() => {
        if (token === activePlayToken) setSpeaking(false);
      })
      .catch(() => {
        if (token === activePlayToken) {
          speakWithWebFallback(trimmed, rate, token, estimatedMs, speaker);
        }
      });
    return;
  }

  speakWithWebFallback(trimmed, rate, token, estimatedMs, speaker);
}

/**
 * Plays natural English pronunciation using a 3-layer online + offline strategy:
 * 1. Bundled local offline MP3 audio clip (works 100% offline in Web, PWA & Android APK)
 * 2. Native Android TextToSpeech plugin (when running inside Capacitor APK)
 * 3. Browser Web Speech API fallback
 */
export function speak(text?: string | null, rate = 0.85, speaker?: 'girl' | 'boy') {
  if (mutedState || !text) return;
  const trimmed = text.trim();
  if (!trimmed) return;

  stopSpeaking();
  const token = activePlayToken;
  const estimatedMs = Math.min(7000, Math.max(700, (trimmed.length * 88) / Math.max(0.5, rate) + 350));

  const key = normalizeKey(trimmed);
  const mp3Url = OFFLINE_AUDIO_MAP[key];

  if (mp3Url) {
    const el = getOrCreateAudioEl();
    if (el) {
      el.onended = () => {
        if (token === activePlayToken) setSpeaking(false);
      };
      el.onerror = () => {
        if (token === activePlayToken) {
          speakWithNativeOrWebFallback(trimmed, rate, token, estimatedMs, speaker);
        }
      };
      el.src = mp3Url;
      // Map rate 0.85 -> 1.0 normal speed; 0.56 -> 0.72 clear slow mode
      const playbackRate = rate < 0.7 ? 0.72 : rate > 1.0 ? Math.min(1.3, rate) : 0.96;
      el.playbackRate = playbackRate;
      el.volume = 1.0;

      setSpeaking(true, estimatedMs + 500, {
        text: trimmed,
        speaker,
        mode: 'audio',
        token,
      });
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (token === activePlayToken) {
            speakWithNativeOrWebFallback(trimmed, rate, token, estimatedMs, speaker);
          }
        });
      }
      return;
    }
  }

  speakWithNativeOrWebFallback(trimmed, rate, token, estimatedMs, speaker);
}

function scheduleOscillator(
  ctx: AudioContext,
  freq: number,
  duration: number,
  type: OscillatorType,
  delay: number,
  volume: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const startTime = ctx.currentTime + delay;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.2
) {
  if (mutedState || typeof window === 'undefined') return;
  try {
    const ctx = getOrCreateAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          scheduleOscillator(ctx, freq, duration, type, delay, volume);
        })
        .catch(() => {});
    } else {
      scheduleOscillator(ctx, freq, duration, type, delay, volume);
    }
  } catch {
    // Ignore Web Audio API errors
  }
}

export const sfx = {
  ok() {
    playTone(660, 0.15);
    playTone(990, 0.25, 'sine', 0.12);
  },
  no() {
    playTone(180, 0.25, 'square', 0, 0.09);
  },
  win() {
    [523, 659, 784, 1047].forEach((freq, idx) => {
      playTone(freq, 0.3, 'triangle', idx * 0.13);
    });
  },
  tap() {
    playTone(520, 0.07, 'triangle', 0, 0.11);
  },
  greet() {
    playTone(587, 0.12, 'triangle', 0, 0.15);
    playTone(784, 0.14, 'triangle', 0.09, 0.16);
    playTone(1046, 0.22, 'sine', 0.18, 0.15);
  },
  cheer() {
    playTone(659, 0.11, 'triangle', 0, 0.14);
    playTone(880, 0.14, 'triangle', 0.08, 0.15);
    playTone(1174, 0.2, 'sine', 0.16, 0.14);
  },
  traceStep(ratio: number) {
    const clamped = Math.max(0, Math.min(1, ratio));
    const freq = 440 + clamped * 440;
    playTone(freq, 0.08, 'sine', 0, 0.1);
  },
  pop() {
    playTone(740, 0.09, 'triangle', 0, 0.14);
    playTone(1108, 0.12, 'sine', 0.05, 0.12);
  },
};
