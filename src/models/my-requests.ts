import type { RequestStatus, RiskLevel } from "@/models/governance";

export interface MyRequestItem {
  id: string;
  title: string;
  patternLabel: string;
  status: RequestStatus;
  riskLevel: RiskLevel;
  /** The concrete next step on the request (an action or who holds it). */
  nextStep: string;
  /** True when the next step is the current user's to take. */
  awaitingYou: boolean;
  submittedBy: string;
  lastUpdated: string;
  href: string;
}

export type MyRequestsFilterId = "all" | "action" | "active" | "closed";

/** A list view of the requests; `requestIds` keeps the list order. */
export interface MyRequestsFilter {
  id: MyRequestsFilterId;
  label: string;
  requestIds: string[];
}

export interface MyRequestsData {
  requests: MyRequestItem[];
  filters: MyRequestsFilter[];
}
