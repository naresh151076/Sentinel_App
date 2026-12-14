// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import { ROUTES } from "@/constants/routes";
import type {
  AttentionItem,
  MonitoringNote,
  GovernanceStat,
  RecentRequestItem,
} from "@/models/governance";

export const GOVERNANCE_STATS: GovernanceStat[] = [
  {
    id: "recent-requests",
    value: 12,
    label: "My recent requests",
    sublabel: "Updated today",
    href: ROUTES.myRequests,
  },
  {
    id: "pending-reviews",
    value: 3,
    label: "My pending reviews",
    sublabel: "1 needs input",
    href: ROUTES.assessments,
  },
  {
    id: "active-approvals",
    value: 18,
    label: "Active approvals",
    sublabel: "Monitored usage",
    href: ROUTES.monitoring,
  },
  {
    id: "alerts",
    value: 2,
    label: "Alerts",
    sublabel: "At risk of delay",
    emphasis: true,
    href: ROUTES.monitoring,
  },
];

export const RECENT_REQUESTS: RecentRequestItem[] = [
  {
    id: "eu-client-analytics",
    title: "EU client analytics",
    subtitle: "Awaiting requester confirmation",
    badge: { label: "Needs input", variant: "critical" },
    href: ROUTES.assessments,
  },
  {
    id: "cloud-migration-review",
    title: "Cloud migration review",
    subtitle: "Evidence pack complete",
    badge: { label: "Ready for DUA", variant: "neutral" },
    href: ROUTES.assessments,
  },
  {
    id: "model-training-assessment",
    title: "Model training assessment",
    subtitle: "Expert review in progress",
    badge: { label: "High risk route", variant: "dark" },
    href: ROUTES.assessments,
  },
  {
    id: "third-party-sharing-agreement",
    title: "Third-party sharing agreement",
    subtitle: "Sponsor sign-off pending",
    badge: { label: "Awaiting sponsor", variant: "critical" },
    href: ROUTES.assessments,
  },
  {
    id: "data-retention-policy-refresh",
    title: "Data retention policy refresh",
    subtitle: "Auto-validated against catalog",
    badge: { label: "Auto-approved", variant: "neutral" },
    href: ROUTES.assessments,
  },
];

export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: "hosting-region-changed",
    title: "Application hosting region changed",
    description: "2 approvals to revalidate",
    href: ROUTES.monitoring,
  },
  {
    id: "eu-client-analytics-input",
    title: "EU client analytics needs your input",
    description: "1 question open",
    href: ROUTES.assessments,
  },
];

export const MONITORING_NOTE: MonitoringNote = {
  monitoredCount: 18,
  href: ROUTES.monitoring,
};
