// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import { ROUTES } from "@/constants/routes";
import type {
  DomainApproval,
  MonitoringAlert,
  MonitoringPipeline,
  MonitoringStat,
} from "@/models/monitoring";

export const MONITORING_STATS: MonitoringStat[] = [
  {
    id: "governance-health",
    value: "96%",
    label: "Governance health",
    trend: { label: "+3 pts vs last month", direction: "up" },
    href: ROUTES.reports,
  },
  {
    id: "active-approvals",
    value: "128",
    label: "Active approvals",
    sublabel: "+12 this month",
    href: ROUTES.myRequests,
  },
  {
    id: "approvals-at-risk",
    value: "8",
    label: "Approvals at risk",
    sublabel: "+3 this week",
    emphasis: true,
    href: ROUTES.assessments,
  },
  {
    id: "metadata-changes",
    value: "14",
    label: "Metadata changes",
    sublabel: "+4 this week",
    href: ROUTES.monitoring,
  },
  {
    id: "overdue-revalidations",
    value: "3",
    label: "Overdue revalidations",
    sublabel: "Oldest 12 days",
    emphasis: true,
    href: ROUTES.assessments,
  },
];

export const MONITORING_ALERTS: MonitoringAlert[] = [
  {
    id: "dataset-classification-changed",
    title: "Dataset classification changed",
    detail: "FR_RETAIL_TXN · C2 → C3",
    source: "Data Catalog",
    impact: "high",
    affected: 3,
    status: "new",
    detected: "2h ago",
    href: ROUTES.assessments,
  },
  {
    id: "application-moved-region",
    title: "Application moved region",
    detail: "Pricing Engine · Paris → Singapore",
    source: "Application Catalog",
    impact: "high",
    affected: 2,
    status: "in-review",
    detected: "1d ago",
    href: ROUTES.assessments,
  },
  {
    id: "consent-scope-narrowed",
    title: "Consent scope narrowed",
    detail: "CRM_CONSENT · marketing opt-in",
    source: "Data Catalog",
    impact: "medium",
    affected: 1,
    status: "new",
    detected: "1d ago",
    href: ROUTES.assessments,
  },
  {
    id: "storage-country-added",
    title: "Storage country added",
    detail: "Loyalty Hub · United States",
    source: "Application Catalog",
    impact: "medium",
    affected: 1,
    status: "new",
    detected: "3d ago",
    href: ROUTES.assessments,
  },
  {
    id: "data-owner-changed",
    title: "Data owner changed",
    detail: "HR_ANALYTICS · re-attestation due",
    source: "Data Catalog",
    impact: "low",
    affected: 1,
    status: "in-review",
    detected: "4d ago",
    href: ROUTES.assessments,
  },
];

/** Sums to the "Active approvals" KPI (128). */
export const DOMAIN_APPROVALS: DomainApproval[] = [
  { id: "retail-banking", label: "Retail Banking", count: 46 },
  { id: "finance-markets", label: "Finance & Markets", count: 32 },
  { id: "human-resources", label: "Human Resources", count: 22 },
  { id: "it-operations", label: "IT & Operations", count: 17 },
  { id: "compliance-legal", label: "Compliance & Legal", count: 11 },
];

/** 9 + 5 = the 14 metadata changes in the KPI row. */
export const MONITORING_PIPELINE: MonitoringPipeline = {
  monitoredAssets: 1240,
  clearedByRules: 9,
  sentToReview: 5,
};
