"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Page } from "@/components/layout/page";
import { ChatBubble, ChatThread } from "@/components/shared/chat-bubble";
import { Composer } from "@/components/shared/composer";
import { CallEvent } from "@/components/shared/call-event";
import { IntakeHeading } from "@/components/shared/intake-heading";
import { StreamingText } from "@/components/shared/streaming-text";
import { VoiceBar } from "@/components/shared/voice-bar";
import { RequestDraftPanel } from "@/components/views/new-request/request-draft-panel";
import { StarterCards } from "@/components/views/new-request/starter-cards";
import { WorkTrace } from "@/components/views/new-request/work-trace";
import { NEW_REQUEST_COPY, VOICE_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { SPEECH_WORDS_PER_SECOND } from "@/lib/speech";
import {
  useVoiceConversation,
  type VoiceEndReason,
} from "@/lib/use-voice-conversation";
import type { CallEvent as CallEventModel } from "@/models/conversation";
import type {
  InterpretedRequest,
  ReplySegment,
} from "@/models/interpreted-request";
import type {
  NewRequestScenario,
  QuickReply,
  SentinelReply,
} from "@/models/new-request";

interface NewRequestFlowProps {
  /** What the user typed on Home (?message=…), if anything. */
  initialMessage?: string;
  /** Open straight into voice mode (Home's voice button). */
  startVoice?: boolean;
  /** For the greeting on the empty screen. */
  firstName?: string;
  scenario: NewRequestScenario;
  interpreted: InterpretedRequest;
}

/** A turn in the thread. Sentinel turns carry plain text or emphasised segments. */
interface MessageTurn {
  id: string;
  role: "user" | "sentinel";
  content: string | ReplySegment[];
  /** Show the one-line work trace above the reply. */
  trace?: boolean;
}

/** A call-log marker (voice call started / ended). */
interface EventTurn {
  id: string;
  role: "event";
  event: CallEventModel;
}

type Turn = MessageTurn | EventTurn;

function sentinelTurn(id: string, reply: SentinelReply): MessageTurn {
  return {
    id,
    role: "sentinel",
    content: reply.segments,
    trace: reply.showTrace,
  };
}

function plainText(content: MessageTurn["content"]): string {
  return typeof content === "string"
    ? content
    : content.map((part) => part.text).join("");
}

/** Voice shortcuts: map a spoken answer onto the on-screen action. */
const SAYS_YES = /(yes|yeah|yep|correct|pseudonymi[sz]ed|tokeni[sz]ed)/i;
const SAYS_NO = /(no|nope|identifiable|not)/i;
const SAYS_SUBMIT = /(submit|send|go ahead|confirm|do it)/i;

function intake(text: string, reply: SentinelReply): Turn[] {
  return [
    { id: "intake", role: "user", content: text },
    sentinelTurn(`reply-${reply.id}`, reply),
  ];
}

/**
 * New Request — one conversation, no workflow. The user says what they want;
 * Sentinel checks metadata, matches a pattern and decides the branch itself
 * (ready / clarify / expert review). The draft fills in alongside in the
 * context panel; Submit appears where the decision is made.
 */
export function NewRequestFlow({
  initialMessage,
  startVoice,
  firstName,
  scenario,
  interpreted,
}: NewRequestFlowProps) {
  const replies = useMemo(
    () => new Map(scenario.replies.map((reply) => [reply.id, reply])),
    [scenario.replies],
  );
  const firstReply = replies.get(scenario.firstReplyId)!;

  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>(() =>
    initialMessage ? intake(initialMessage, firstReply) : [],
  );
  const [active, setActive] = useState<SentinelReply | null>(
    initialMessage ? firstReply : null,
  );
  const [fills, setFills] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string>();

  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [turns.length]);

  const hasIntake = turns.some((turn) => turn.role === "user");
  const fields = interpreted.fields.map((field) => ({
    ...field,
    value: field.value ?? fills[field.id],
  }));
  const submitLabel =
    active && active.outcome !== "clarify" && !submittedId
      ? NEW_REQUEST_COPY.submitAction[active.outcome]
      : undefined;

  function handleSend(text: string) {
    if (!hasIntake) {
      setTurns((current) => [...current, ...intake(text, firstReply)]);
      setActive(firstReply);
    } else {
      setTurns((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "user", content: text },
        {
          id: crypto.randomUUID(),
          role: "sentinel",
          content: scenario.acknowledgement,
        },
      ]);
    }
    setInput("");
  }

  function handleQuickReply(option: QuickReply) {
    const next = replies.get(option.nextReplyId);
    if (!next) return;
    setFills((current) => ({
      ...current,
      ...Object.fromEntries(
        option.fills.map((fill) => [fill.fieldId, fill.value]),
      ),
    }));
    setTurns((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", content: option.label },
      sentinelTurn(`reply-${next.id}`, next),
    ]);
    setActive(next);
  }

  function handleSubmit() {
    const submission = active?.submission;
    if (!submission) return;
    setSubmittedId(submission.requestId);
    setTurns((current) => [
      ...current,
      { id: "submitted", role: "sentinel", content: submission.segments },
    ]);
  }

  /** A spoken turn: answers the open question or submits when it can, else is a message. */
  function handleUtterance(text: string) {
    const options =
      active?.outcome === "clarify" ? (active.quickReplies ?? []) : [];
    const yes = SAYS_YES.test(text);
    const no = SAYS_NO.test(text) && !yes;
    if (options.length > 1 && (yes || no)) {
      handleQuickReply(options[yes ? 0 : 1]);
    } else if (submitLabel && SAYS_SUBMIT.test(text)) {
      setTurns((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "user", content: text },
      ]);
      handleSubmit();
    } else {
      handleSend(text);
    }
  }

  // Call log: every voice call is framed in the thread with start, end and duration.
  const callStartRef = useRef<number>(0);

  function logCall(event: CallEventModel) {
    setTurns((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "event", event },
    ]);
  }

  function handleCallStart() {
    callStartRef.current = Date.now();
    logCall({ kind: "started", at: new Date().toISOString() });
  }

  function handleCallEnd(reason: VoiceEndReason) {
    if (reason === "denied") {
      toast.error(VOICE_COPY.denied);
      logCall({ kind: "failed", at: new Date().toISOString() });
      return;
    }
    logCall({
      kind: "ended",
      at: new Date().toISOString(),
      durationSeconds: Math.round((Date.now() - callStartRef.current) / 1000),
    });
  }

  const voice = useVoiceConversation({
    onUtterance: handleUtterance,
    onStart: handleCallStart,
    onEnd: handleCallEnd,
  });
  const voiceOn = voice.state !== "off";

  function handleVoice() {
    if (voice.supported) voice.start();
    else toast.error(VOICE_COPY.unsupported);
  }

  // Home's voice button lands here with ?voice=1 — open the line once.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!startVoice || autoStarted.current || !voice.supported) return;
    autoStarted.current = true;
    voice.start();
  }, [startVoice, voice]);

  // In voice mode Sentinel says each new reply aloud while it types.
  const lastTurn = turns.findLast(
    (turn): turn is MessageTurn => turn.role !== "event",
  );
  const spokenId = useRef<string>(undefined);
  useEffect(() => {
    if (
      !voiceOn ||
      lastTurn?.role !== "sentinel" ||
      spokenId.current === lastTurn.id
    )
      return;
    spokenId.current = lastTurn.id;
    void voice.speak(plainText(lastTurn.content));
  }, [lastTurn, voiceOn, voice]);

  return (
    <Page fill>
      {hasIntake ? (
        <RequestDraftPanel
          fields={fields}
          interpreted={interpreted}
          submitLabel={submitLabel}
          submittedId={submittedId}
          onSubmit={handleSubmit}
        />
      ) : null}

      {/* One centred reading column: comfortable line length on any width. */}
      <div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col gap-4">
        <div className="scrollbar-hide flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-4">
          {turns.length > 0 ? (
            <ChatThread>
              {turns.map((turn) =>
                turn.role === "event" ? (
                  <CallEvent key={turn.id} event={turn.event} />
                ) : (
                  <ChatBubble key={turn.id} role={turn.role}>
                    {turn.role === "user" ? (
                      plainText(turn.content)
                    ) : (
                      <div className="flex flex-col gap-2">
                        {turn.trace ? (
                          <WorkTrace interpreted={interpreted} />
                        ) : null}
                        <p>
                          {/* Only the newest reply animates; in voice it keeps pace with speech. */}
                          <StreamingText
                            content={turn.content}
                            stream={turn.id === lastTurn?.id}
                            wordsPerSecond={
                              voiceOn ? SPEECH_WORDS_PER_SECOND : undefined
                            }
                          />
                        </p>
                      </div>
                    )}
                  </ChatBubble>
                ),
              )}
            </ChatThread>
          ) : null}
          {hasIntake ? null : (
            <div className="flex flex-1 flex-col justify-center md:items-center">
              <IntakeHeading
                title={NEW_REQUEST_COPY.emptyTitle}
                firstName={firstName}
              />
            </div>
          )}

          {/* Actions belong to Sentinel's latest turn. */}
          {active?.outcome === "clarify" ? (
            <div className="flex flex-wrap gap-2">
              {active.quickReplies?.map((option) => (
                <Button
                  key={option.label}
                  variant="secondary"
                  onClick={() => handleQuickReply(option)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          ) : null}
          {submitLabel ? (
            <Button className="self-start" onClick={handleSubmit}>
              {submitLabel}
            </Button>
          ) : null}
          {submittedId ? (
            <Button variant="secondary" className="self-start" asChild>
              <Link href={ROUTES.assessments}>
                {NEW_REQUEST_COPY.viewAssessment}
              </Link>
            </Button>
          ) : null}
          <div ref={endRef} />
        </div>

        {!hasIntake ? (
          <StarterCards
            starters={scenario.suggestions}
            onSelect={(starter) => handleSend(starter.label)}
          />
        ) : null}

        {voiceOn ? (
          <VoiceBar
            state={voice.state}
            interim={voice.interim}
            muted={voice.muted}
            startedAt={voice.startedAt}
            onToggleMute={voice.toggleMute}
            onEnd={voice.stop}
          />
        ) : (
          <Composer
            value={input}
            onValueChange={setInput}
            onSubmit={handleSend}
            onVoice={handleVoice}
            placeholder={
              hasIntake
                ? NEW_REQUEST_COPY.placeholders.followUp
                : NEW_REQUEST_COPY.placeholders.intake
            }
          />
        )}
      </div>
    </Page>
  );
}
