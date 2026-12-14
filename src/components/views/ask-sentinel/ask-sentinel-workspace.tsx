"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AskSentinelHero } from "@/components/views/ask-sentinel/ask-sentinel-hero";
import { VOICE_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { isVoiceSupported } from "@/lib/speech";
import type { UsagePattern } from "@/models/pattern";

/**
 * Home main column: the intake entry point only. Submitting hands the text
 * to New Request, which owns the one and only conversation.
 */
export function AskSentinelWorkspace({
  patterns,
  firstName,
}: {
  patterns: UsagePattern[];
  firstName?: string;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState("");

  function handleSubmit(text: string) {
    router.push(`${ROUTES.newRequest}?message=${encodeURIComponent(text)}`);
  }

  // Voice opens the conversation screen straight into voice mode.
  function handleVoice() {
    if (isVoiceSupported()) router.push(`${ROUTES.newRequest}?voice=1`);
    else toast.error(VOICE_COPY.unsupported);
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AskSentinelHero
        patterns={patterns}
        firstName={firstName}
        draft={draft}
        onDraftChange={setDraft}
        onSubmit={handleSubmit}
        onVoice={handleVoice}
      />
    </div>
  );
}
