// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import type { NewRequestScenario } from "@/models/new-request";

export const NEW_REQUEST_SCENARIO: NewRequestScenario = {
  suggestions: [
    {
      id: "loyalty",
      label: "Use FR card transactions for a loyalty model",
      pattern: "Data usage · pre-approved",
      icon: "target",
    },
    {
      id: "churn",
      label: "Train a churn model on retail customer data",
      pattern: "AI / model training",
      icon: "cpu",
    },
    {
      id: "marketing",
      label: "Give marketing access to transaction history",
      pattern: "Access review",
      icon: "users",
    },
  ],
  firstReplyId: "clarify-pseudonymisation",
  replies: [
    {
      id: "clarify-pseudonymisation",
      outcome: "clarify",
      showTrace: true,
      segments: [
        { text: "This fits a " },
        { text: "pre-approved pattern", emphasis: true },
        { text: " and your catalogues cover the rest. One gap: will " },
        { text: "customer-level data be pseudonymised", emphasis: true },
        { text: " before it reaches the model?" },
      ],
      quickReplies: [
        {
          label: "Yes, pseudonymised",
          fills: [{ fieldId: "pseudonymisation", value: "Yes · tokenised IDs" }],
          nextReplyId: "ready",
        },
        {
          label: "No, identifiable",
          fills: [{ fieldId: "pseudonymisation", value: "No · identifiable" }],
          nextReplyId: "expert-review",
        },
      ],
    },
    {
      id: "ready",
      outcome: "ready",
      segments: [
        { text: "Your request is drafted and complete. " },
        { text: "Low risk", emphasis: true },
        { text: " — submit it to start approval." },
      ],
      submission: {
        requestId: "REQ-2026-0453",
        segments: [
          { text: "Submitted " },
          { text: "REQ-2026-0453", emphasis: true },
          { text: " · Low risk, approve with conditions · Next: data owner sign-off." },
        ],
      },
    },
    {
      id: "expert-review",
      outcome: "expert-review",
      segments: [
        { text: "Identifiable customer data falls outside the pre-approved pattern, so this " },
        { text: "routes to privacy expert review", emphasis: true },
        { text: " before DUA. Your draft is ready to send." },
      ],
      submission: {
        requestId: "REQ-2026-0453",
        segments: [
          { text: "Submitted " },
          { text: "REQ-2026-0453", emphasis: true },
          { text: " · Medium risk, expert review · Next: privacy reviewer." },
        ],
      },
    },
  ],
  acknowledgement: "Noted — I've added that to the draft.",
};
