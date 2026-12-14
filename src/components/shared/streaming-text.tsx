"use client";

import { useEffect, useMemo, useState } from "react";
import { HighlightedText } from "@/components/shared/highlighted-text";
import { useMediaQuery } from "@/lib/use-media-query";
import { STREAM_WORDS_PER_SECOND } from "@/lib/speech";
import type { ReplySegment } from "@/models/interpreted-request";

interface StreamingTextProps {
  /** Plain text or emphasised segments (rendered via HighlightedText). */
  content: string | ReplySegment[];
  /** Stream word by word; false renders the full text immediately. */
  stream?: boolean;
  /** Pace. Voice mode passes the speaking pace so text tracks the voice. */
  wordsPerSecond?: number;
  onDone?: () => void;
}

/** Split segments into word-sized tokens, keeping each token's emphasis. */
function tokenize(segments: ReplySegment[]): ReplySegment[] {
  return segments.flatMap((segment) =>
    (segment.text.match(/\S+\s*|\s+/g) ?? []).map((text) => ({
      text,
      emphasis: segment.emphasis,
    })),
  );
}

/** Re-merge adjacent tokens with the same emphasis into segments. */
function merge(tokens: ReplySegment[]): ReplySegment[] {
  return tokens.reduce<ReplySegment[]>((out, token) => {
    const last = out[out.length - 1];
    if (last && Boolean(last.emphasis) === Boolean(token.emphasis)) {
      last.text += token.text;
    } else {
      out.push({ ...token });
    }
    return out;
  }, []);
}

/**
 * StreamingText — Sentinel's replies "type" in word by word (text mode),
 * or in step with its voice (voice mode). A blinking caret marks an
 * in-progress reply. Respects prefers-reduced-motion (renders at once).
 */
export function StreamingText({
  content,
  stream = true,
  wordsPerSecond = STREAM_WORDS_PER_SECOND,
  onDone,
}: StreamingTextProps) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const tokens = useMemo(
    () => tokenize(typeof content === "string" ? [{ text: content }] : content),
    [content],
  );
  const animate = stream && !reducedMotion;
  const [shown, setShown] = useState(animate ? 0 : tokens.length);
  const visible = animate ? shown : tokens.length;
  const done = visible >= tokens.length;

  useEffect(() => {
    if (!animate) return;
    const timer = setInterval(() => {
      setShown((count) => {
        if (count >= tokens.length) {
          clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, 1000 / wordsPerSecond);
    return () => clearInterval(timer);
  }, [animate, tokens.length, wordsPerSecond]);

  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  return (
    <>
      <HighlightedText segments={merge(tokens.slice(0, visible))} />
      {done ? null : (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 animate-caret-blink bg-current"
        />
      )}
    </>
  );
}
