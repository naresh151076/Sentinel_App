import type { IconName } from "@/models/icon";
import type { ReplySegment } from "@/models/interpreted-request";

/**
 * Sentinel's branch for a request — decided by the AI from metadata and the
 * matched pattern, not by a fixed workflow:
 *   ready          clean pre-approved match, complete draft → one Submit
 *   clarify        a gap or ambiguity → ask only that, then proceed
 *   expert-review  high-risk / novel → explain why it routes to experts
 */
export type SentinelOutcome = "ready" | "clarify" | "expert-review";

export interface FieldFill {
  fieldId: string;
  value: string;
}

/** A one-tap answer to a clarifying question. */
export interface QuickReply {
  label: string;
  /** Draft fields this answer resolves. */
  fills: FieldFill[];
  /** The Sentinel reply this answer leads to. */
  nextReplyId: string;
}

/** What Sentinel says once the request is submitted. */
export interface SubmissionResult {
  requestId: string;
  segments: ReplySegment[];
}

export interface SentinelReply {
  id: string;
  outcome: SentinelOutcome;
  segments: ReplySegment[];
  /** Show the one-line work trace (sources checked → pattern matched). */
  showTrace?: boolean;
  /** `clarify` only. */
  quickReplies?: QuickReply[];
  /** `ready` / `expert-review` only. */
  submission?: SubmissionResult;
}

/** A one-tap conversation starter on the empty screen. */
export interface Starter {
  id: string;
  /** The request, sent as the user's first message. */
  label: string;
  /** The governance pattern it maps to. */
  pattern: string;
  icon: IconName;
}

/** The conversation script the prototype plays back. */
export interface NewRequestScenario {
  /** Starters offered on an empty conversation. */
  suggestions: Starter[];
  /** Sentinel's first reply to any intake message. */
  firstReplyId: string;
  replies: SentinelReply[];
  /** Reply to free text typed after intake. */
  acknowledgement: string;
}
