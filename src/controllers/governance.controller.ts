// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type {
  AttentionItem,
  MonitoringNote,
  GovernanceStat,
  RecentRequestItem,
} from "@/models/governance";
import { GOVERNANCE_STATS, RECENT_REQUESTS, ATTENTION_ITEMS, MONITORING_NOTE } from "@/mocks/governance.mock";

export async function getGovernanceStats(): Promise<GovernanceStat[]> {
  return GOVERNANCE_STATS;
}

export async function getRecentRequests(): Promise<RecentRequestItem[]> {
  return RECENT_REQUESTS;
}

export async function getAttentionItems(): Promise<AttentionItem[]> {
  return ATTENTION_ITEMS;
}

export async function getActiveApprovalsCount(): Promise<number> {
  return (
    GOVERNANCE_STATS.find((stat) => stat.id === "active-approvals")?.value ??
    0
  );
}

export async function getMonitoringNote(): Promise<MonitoringNote> {
  return MONITORING_NOTE;
}
