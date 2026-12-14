"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getRecognitionConstructor,
  isVoiceSupported,
  pickVoice,
  type Recognition,
} from "@/lib/speech";

export type VoiceState = "off" | "listening" | "thinking" | "speaking";

interface UseVoiceConversationOptions {
  /** A finished user utterance — submit it as the user's turn. */
  onUtterance: (text: string) => void;
  /** The line opened (call started). */
  onStart?: () => void;
  /** The line closed: hung up by the user, or the microphone was refused. */
  onEnd?: (reason: VoiceEndReason) => void;
  lang?: string;
}

export type VoiceEndReason = "ended" | "denied";

export interface VoiceConversation {
  supported: boolean;
  state: VoiceState;
  /** Live (not yet final) transcript of what the user is saying. */
  interim: string;
  muted: boolean;
  /** When the current call started (epoch ms); null when off. */
  startedAt: number | null;
  start: () => void;
  stop: () => void;
  toggleMute: () => void;
  /** Speak Sentinel's reply. Resolves when finished or interrupted. */
  speak: (text: string) => Promise<void>;
  /** Mark that a reply is being prepared (between utterance and speech). */
  setThinking: () => void;
}

const subscribeNever = () => () => {};

/** Ignore barge-in for this long after speech starts (speaker echo). */
const BARGE_IN_GRACE_MS = 600;

/**
 * Full-duplex voice loop: the microphone stays open while Sentinel speaks,
 * so the user can interrupt at any time ("barge-in") — speaking cancels the
 * reply mid-sentence, like a real conversation.
 */
export function useVoiceConversation({
  onUtterance,
  onStart,
  onEnd,
  lang = "en-GB",
}: UseVoiceConversationOptions): VoiceConversation {
  const [state, setState] = useState<VoiceState>("off");
  const [interim, setInterim] = useState("");
  const [muted, setMuted] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  // Client-only capability; the server renders as unsupported (no mic button flash).
  const supported = useSyncExternalStore(subscribeNever, isVoiceSupported, () => false);

  const recognitionRef = useRef<Recognition | null>(null);
  const activeRef = useRef(false);
  const mutedRef = useRef(false);
  const speakingSinceRef = useRef(0);
  const finishSpeechRef = useRef<(() => void) | null>(null);
  const onUtteranceRef = useRef(onUtterance);
  const onStartRef = useRef(onStart);
  const onEndRef = useRef(onEnd);
  const relistenRef = useRef<() => void>(() => {});

  useEffect(() => {
    onUtteranceRef.current = onUtterance;
    onStartRef.current = onStart;
    onEndRef.current = onEnd;
  }, [onUtterance, onStart, onEnd]);

  const cancelSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    finishSpeechRef.current?.();
    finishSpeechRef.current = null;
  }, []);

  /** Close the line and report why — once per call. */
  const hangUp = useCallback(
    (reason: VoiceEndReason) => {
      const wasActive = activeRef.current;
      activeRef.current = false;
      recognitionRef.current?.abort();
      recognitionRef.current = null;
      cancelSpeech();
      setInterim("");
      setState("off");
      setStartedAt(null);
      if (wasActive) onEndRef.current?.(reason);
    },
    [cancelSpeech],
  );
  const hangUpRef = useRef(hangUp);
  useEffect(() => {
    hangUpRef.current = hangUp;
  }, [hangUp]);

  const listen = useCallback(() => {
    const Ctor = getRecognitionConstructor();
    if (!Ctor || recognitionRef.current) return;
    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      if (mutedRef.current) return;
      let partial = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0].transcript.trim();
        if (!text) continue;
        // Barge-in: the user talking over Sentinel stops the reply.
        if (
          finishSpeechRef.current &&
          Date.now() - speakingSinceRef.current > BARGE_IN_GRACE_MS
        ) {
          cancelSpeech();
          setState("listening");
        }
        if (result.isFinal) {
          setInterim("");
          setState("thinking");
          onUtteranceRef.current(text);
        } else {
          partial += `${text} `;
        }
      }
      if (partial) setInterim(partial.trim());
    };

    // Browsers end recognition after silence — keep the line open.
    recognition.onend = () => {
      recognitionRef.current = null;
      if (activeRef.current) relistenRef.current();
    };
    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        hangUpRef.current("denied");
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [cancelSpeech, lang]);

  useEffect(() => {
    relistenRef.current = listen;
  }, [listen]);

  const stop = useCallback(() => hangUp("ended"), [hangUp]);

  const start = useCallback(() => {
    if (!supported || activeRef.current) return;
    activeRef.current = true;
    mutedRef.current = false;
    setMuted(false);
    setStartedAt(Date.now());
    setState("listening");
    onStartRef.current?.();
    listen();
  }, [listen, supported]);

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    setInterim("");
  }, []);

  const setThinking = useCallback(() => setState("thinking"), []);

  const speak = useCallback(
    (text: string) =>
      new Promise<void>((resolve) => {
        if (!activeRef.current) return resolve();
        cancelSpeech();
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = pickVoice();
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang ?? lang;
        utterance.rate = 1.04;

        const finish = () => {
          if (finishSpeechRef.current !== finish) return;
          finishSpeechRef.current = null;
          if (activeRef.current) setState("listening");
          resolve();
        };
        finishSpeechRef.current = finish;
        utterance.onend = finish;
        utterance.onerror = finish;

        speakingSinceRef.current = Date.now();
        setState("speaking");
        window.speechSynthesis.speak(utterance);
      }),
    [cancelSpeech, lang],
  );

  useEffect(() => stop, [stop]);

  return {
    supported,
    state,
    interim,
    muted,
    startedAt,
    start,
    stop,
    toggleMute,
    speak,
    setThinking,
  };
}
