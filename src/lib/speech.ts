"use client";

/**
 * Browser speech plumbing for voice mode (Web Speech API). This is the
 * prototype's stand-in for a real-time speech service: swap these hooks
 * for a streaming STT/TTS connector later and the UI stays the same.
 *
 * Minimal typings — SpeechRecognition isn't in TypeScript's DOM lib.
 */

export interface RecognitionAlternative {
  transcript: string;
}
export interface RecognitionResult {
  isFinal: boolean;
  0: RecognitionAlternative;
}
export interface RecognitionEvent {
  resultIndex: number;
  results: ArrayLike<RecognitionResult>;
}
export interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
}
type RecognitionConstructor = new () => Recognition;

export function getRecognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isVoiceSupported(): boolean {
  return (
    getRecognitionConstructor() !== null &&
    typeof window !== "undefined" &&
    "speechSynthesis" in window
  );
}

/** Prefer a natural British/European English voice, then any English. */
export function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const preferred = [
    "Google UK English Female",
    "Microsoft Libby Online (Natural) - English (United Kingdom)",
    "Microsoft Sonia Online (Natural) - English (United Kingdom)",
    "Serena",
    "Kate",
    "Samantha",
  ];
  for (const name of preferred) {
    const match = voices.find((voice) => voice.name === name);
    if (match) return match;
  }
  return (
    voices.find((voice) => voice.lang === "en-GB") ??
    voices.find((voice) => voice.lang.startsWith("en")) ??
    null
  );
}

/** Average speaking pace used to keep on-screen text in step with speech. */
export const SPEECH_WORDS_PER_SECOND = 2.7;
/** Text-mode streaming pace (faster than speech, still readable). */
export const STREAM_WORDS_PER_SECOND = 14;
