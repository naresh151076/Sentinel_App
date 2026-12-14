"use client";

import type { FormEvent } from "react";
import { ArrowUp, AudioLines, Paperclip } from "lucide-react";
import { cva } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPOSER_COPY, VOICE_COPY } from "@/constants/copy";
import { useBreakpoint } from "@/lib/use-media-query";

const composerVariants = cva("flex items-center gap-2 rounded-pill p-2", {
  variants: {
    variant: {
      hero: "bg-muted p-2.5",
      pinned: "bg-muted",
    },
  },
});

interface ComposerProps {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (value: string) => void;
  placeholder: string;
  /** Short placeholder for phones; long examples get cut off there. */
  compactPlaceholder?: string;
  /** `hero` = large, labelled CTA on the canvas; `pinned` = compact, inside a surface. */
  variant?: "hero" | "pinned";
  submitLabel?: string;
  /** Shows the voice-mode button; called when the user starts voice. */
  onVoice?: () => void;
}

/**
 * Chat input: attach · text · voice · send. Voice (white circle, icon only — so
 * red send stays the single accent; no black-beside-red clash) appears
 * when `onVoice` is given and stays next to send, so the user can talk or
 * type at any point. Used by every conversational screen.
 */
export function Composer({
  value,
  onValueChange,
  onSubmit,
  placeholder,
  compactPlaceholder = COMPOSER_COPY.compactPlaceholder,
  variant = "pinned",
  submitLabel = "Ask Sentinel",
  onVoice,
}: ComposerProps) {
  const isHero = variant === "hero";
  const roomy = useBreakpoint("sm");
  const shownPlaceholder = roomy ? placeholder : compactPlaceholder;
  const hasText = Boolean(value.trim());

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSubmit(trimmed);
  }

  return (
    <form className={composerVariants({ variant })} onSubmit={handleSubmit}>
      <Button
        type="button"
        variant="ghost"
        size={isHero ? "icon-lg" : "icon"}
        aria-label="Attach a file"
      >
        <Paperclip />
      </Button>
      <Input
        variant="ghost"
        size={isHero ? "lg" : "default"}
        placeholder={shownPlaceholder}
        value={value}
        aria-label={placeholder}
        onChange={(event) => onValueChange(event.target.value)}
      />
      {/* Voice and send sit side by side: talk or type, always one tap away. */}
      {onVoice ? (
        <Button
          type="button"
          variant="outline"
          size={isHero ? "icon-lg" : "icon"}
          aria-label={VOICE_COPY.start}
          title={VOICE_COPY.start}
          onClick={onVoice}
        >
          <AudioLines />
        </Button>
      ) : null}
      {isHero ? (
        <>
          <Button type="submit" size="lg" className="hidden sm:inline-flex" disabled={!hasText}>
            {submitLabel}
            <ArrowUp />
          </Button>
          <Button
            type="submit"
            size="icon-lg"
            className="sm:hidden"
            disabled={!hasText}
            aria-label={submitLabel}
          >
            <ArrowUp />
          </Button>
        </>
      ) : (
        <Button type="submit" size="icon" disabled={!hasText} aria-label={submitLabel}>
          <ArrowUp />
        </Button>
      )}
    </form>
  );
}
