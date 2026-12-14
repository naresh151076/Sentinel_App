import type { ReplySegment } from "@/models/interpreted-request";

export const WORKSPACE_LABEL = "My workspace" as const;

/** Shared by the conversation entry screens (Home, empty New Request). */
export const INTAKE_COPY = {
  greeting: "Bonjour",
} as const;

export const HOME_COPY = {
  heroTitle: [
    { text: "What do you want to do with " },
    { text: "data", emphasis: true },
    { text: "?" },
  ] satisfies ReplySegment[],
  heroPlaceholder:
    "e.g. I want to use customer purchase data for a loyalty programme in France",
  panelTitle: "Overview",
  panelAttention: "Needs attention",
  panelGlance: "At a glance",
  panelRecent: "Recent requests",
  viewAll: "View all",
  monitoringNote: (count: number) => `Monitoring ${count} approved usages`,
} as const;

export const NEW_REQUEST_COPY = {
  emptyTitle: [
    { text: "What do you need to do with " },
    { text: "data", emphasis: true },
    { text: "?" },
  ] satisfies ReplySegment[],
  panelTitle: "Request draft",
  sections: {
    details: "Details",
    pattern: "Matched pattern",
    sources: "Sources",
  },
  pending: "Pending",
  preApproved: "Pre-approved",
  confidenceLabel: "Pattern match confidence",
  approvalPathLabel: "Approval path",
  traceChecked: "Checked",
  submitAction: {
    ready: "Submit request",
    "expert-review": "Submit for expert review",
  },
  submitted: "Submitted",
  viewAssessment: "View assessment",
  placeholders: {
    intake: "Describe the data you want to use and why…",
    followUp: "Add context or ask a question…",
  },
} as const;

export const MONITORING_COPY = {
  title: "Governance control tower",
  filters: {
    domainLabel: "Domain",
    allDomains: "All domains",
    periodLabel: "Period",
    periods: ["Last 7 days", "Last 30 days", "Last 90 days", "Last 12 months"],
    defaultPeriod: "Last 30 days",
  },
  export: "Export",
  alerts: {
    title: "Alerts requiring attention",
    newSuffix: "new",
    review: "Review",
    approval: "approval",
    approvals: "approvals",
    columns: {
      change: "Change",
      source: "Source",
      affected: "Approvals",
      impact: "Impact",
      status: "Status",
      detected: "Detected",
      action: "Action",
    },
    status: { new: "New", "in-review": "In review" },
  },
  domains: { title: "Approvals by domain" },
  workflow: {
    title: "Monitoring workflow",
    monitored: "Assets monitored",
    cleared: "Cleared by rules",
    review: "Sent to reviewers",
  },
} as const;

export const MY_REQUESTS_COPY = {
  title: "My requests",
  newRequest: "New request",
  filtersLabel: "Filter requests",
  filters: {
    all: "All",
    action: "Needs your action",
    active: "In progress",
    closed: "Decided",
  },
  columns: {
    request: "Request",
    status: "Status",
    risk: "Risk",
    nextStep: "Next step",
    requester: "Requester",
    pattern: "Pattern",
    updated: "Updated",
  },
  yourAction: "Your action",
  open: "Open",
  empty: "Nothing here right now.",
} as const;

export const BRAND_COPY = {
  product: "Sentinel",
  owner: "Société Générale",
} as const;

export const ACCOUNT_COPY = {
  menuLabel: "Account",
  switchRole: "Switch role",
  appearance: "Appearance",
  openMenu: "Open navigation",
} as const;

export const SIDEBAR_COPY = {
  pin: "Keep sidebar open",
  unpin: "Collapse sidebar",
} as const;

export const COMPOSER_COPY = {
  /** Shown instead of long example placeholders on phones (< sm). */
  compactPlaceholder: "Message Sentinel…",
} as const;

export const ASSESSMENT_COPY = {
  back: "My requests",
  exportSummary: "Export summary",
  updated: "Updated",
  tabs: [
    { value: "summary", label: "Assessment summary" },
    { value: "approvals", label: "Required approvals" },
    { value: "policies", label: "Applicable policies" },
    { value: "evidence", label: "Evidence" },
    { value: "history", label: "History & changes" },
  ],
  recommendation: "Recommendation",
  risk: "Risk",
  confidence: "Confidence",
  conditions: "Conditions",
  principle: "AI recommends · rules evaluate · humans decide",
  decisionBasis: "Decision basis",
  matchedPattern: "Matched pattern",
  policyAlignment: "Policy alignment",
  applicableRules: "Applicable rules",
  approvalPath: "Estimated approval path",
  keyEvidence: "Key evidence",
  similarApprovals: "Similar past approvals",
} as const;

export const VOICE_COPY = {
  start: "Talk to Sentinel",
  end: "End call",
  mute: "Mute microphone",
  unmute: "Unmute microphone",
  states: {
    off: "Voice off",
    listening: "Listening…",
    thinking: "Thinking…",
    speaking: "Speaking — just talk to interrupt",
  },
  muted: "Microphone muted",
  unsupported: "Voice mode needs Chrome, Edge or Safari with microphone access.",
  denied: "Microphone access is blocked. Allow it in your browser to talk to Sentinel.",
  callLabel: "Voice call",
  events: {
    started: "Voice call started",
    ended: "Voice call ended",
    failed: "Voice call couldn't connect",
  },
} as const;
