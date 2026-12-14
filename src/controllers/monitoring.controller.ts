// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type {
  DomainApproval,
  MonitoringAlert,
  MonitoringPipeline,
  MonitoringStat,
} from "@/models/monitoring";
import {
  DOMAIN_APPROVALS,
  MONITORING_ALERTS,
  MONITORING_PIPELINE,
  MONITORING_STATS,
} from "@/mocks/monitoring.mock";

export async function getMonitoringStats(): Promise<MonitoringStat[]> {
  return MONITORING_STATS;
}

export async function getMonitoringAlerts(): Promise<MonitoringAlert[]> {
  return MONITORING_ALERTS;
}

export async function getDomainApprovals(): Promise<DomainApproval[]> {
  return DOMAIN_APPROVALS;
}

export async function getMonitoringPipeline(): Promise<MonitoringPipeline> {
  return MONITORING_PIPELINE;
}
