// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import type { Assessment, ApprovalStep } from "@/models/assessment";

export const APPROVAL_PATH: ApprovalStep[] = [
  {
    id: "data-owner",
    icon: "database",
    title: "Data Owner",
    owner: "Retail Banking FR · Data Office",
    description: "Confirms dataset scope and classification.",
    status: "completed",
  },
  {
    id: "privacy-review",
    icon: "shield-check",
    title: "Privacy Review",
    owner: "Group Data Protection",
    description: "Validates purpose limitation and residency conditions.",
    status: "current",
  },
  {
    id: "dua-review",
    icon: "file-check-2",
    title: "DUA Review",
    owner: "DUA reviewers · DataGO",
    description: "Final sign-off and recording in DataGO.",
    status: "upcoming",
  },
];

export const ASSESSMENT: Assessment = {
  header: {
    referenceId: "REQ-2026-0453",
    title: "FR retail transaction data for loyalty / marketing model",
    status: "pending-approval",
    submittedBy: "You",
    lastUpdated: "2 hours ago",
  },
  decisionBasis: {
    matchedPattern: "Data Usage – Marketing / Loyalty",
    applicableRules: [
      {
        id: "purpose-limitation",
        name: "Purpose limitation",
        detail: "Marketing use of retail transaction data requires a documented customer consent basis.",
      },
      {
        id: "data-residency",
        name: "Data residency · R2",
        detail: "FR-originated retail data stays within the EEA unless a compliant transfer mechanism applies.",
      },
      {
        id: "sensitivity-threshold",
        name: "Sensitivity threshold · C2",
        detail: "C2 data permits automated, pattern-based review without escalation.",
      },
    ],
    policyAlignmentSummary:
      "Covered by the Loyalty & Marketing pattern under the Master Data Sharing Agreement. No new regulatory interpretation needed.",
    similarApprovals: [
      {
        id: "retail-loyalty-model-v1",
        title: "FR retail transaction data for loyalty scoring (v1)",
        outcome: "Approved with conditions",
        decidedOn: "Mar 2026",
        href: "#",
      },
      {
        id: "eu-client-marketing-segmentation",
        title: "EU client data for marketing segmentation",
        outcome: "Approved",
        decidedOn: "Jan 2026",
        href: "#",
      },
    ],
  },
  riskOutcome: {
    riskLevel: "low",
    confidencePercent: 92,
  },
  recommendation: {
    decision: "Approve with conditions",
    rationale:
      "Catalog metadata confirms a C2 dataset, hosted in the EEA, used by an application that meets residency requirements.",
    conditions: [
      "Customer-level data must be pseudonymised before use in the marketing model",
      "Usage must be re-attested if the dataset classification or hosting location changes",
    ],
  },
  keyEvidence: [
    {
      id: "dataset-classification",
      label: "Dataset classification",
      sublabel: "C2 · Retail transaction data",
    },
    {
      id: "geography-check",
      label: "Geography check",
      sublabel: "FR origin · EEA hosting confirmed",
    },
    {
      id: "security-controls",
      label: "Security controls",
      sublabel: "Encryption at rest + in transit verified",
    },
    {
      id: "policy-mapping",
      label: "Policy mapping",
      sublabel: "Matched to Loyalty & Marketing pattern",
    },
  ],
  approvalPath: APPROVAL_PATH,
  nextStep: {
    primaryActionLabel: "Submit for approval",
    secondaryActionLabel: "Add context",
  },
  requiredApprovals: APPROVAL_PATH,
  applicablePolicies: [
    {
      id: "master-dsa",
      policyName: "Master Data Sharing Agreement — Loyalty & Marketing",
      rationale:
        "Pre-approved usage pattern covers retail transaction data used for loyalty/marketing analytics.",
    },
    {
      id: "data-residency-r2",
      policyName: "Data Localization — R2 Regional (EEA/GDPR)",
      rationale:
        "Dataset originates in FR and must remain within the EEA; hosting location confirmed compliant.",
    },
    {
      id: "sensitivity-c2",
      policyName: "Data Classification — C2 Handling Standard",
      rationale:
        "C2 sensitivity permits automated, pattern-based review without PCA/AI Authority escalation.",
    },
    {
      id: "purpose-limitation",
      policyName: "Purpose Limitation & Consent Policy",
      rationale:
        "Marketing use of customer transaction data requires a documented consent basis, tracked as a condition.",
    },
  ],
  evidenceDocuments: [
    {
      id: "dataset-classification-doc",
      icon: "database",
      label: "Dataset classification record",
      source: "Data Catalog",
      retrievedDate: "Retrieved today",
    },
    {
      id: "geography-doc",
      icon: "map-pin",
      label: "Data residency & origin record",
      source: "Data Catalog",
      retrievedDate: "Retrieved today",
    },
    {
      id: "app-hosting-doc",
      icon: "layout-grid",
      label: "Application hosting profile",
      source: "Application Catalog",
      retrievedDate: "Retrieved today",
    },
    {
      id: "sgi-initiative-doc",
      icon: "building-2",
      label: "Initiative context & scoping",
      source: "SGI",
      retrievedDate: "Retrieved 2 hours ago",
    },
    {
      id: "datago-precedent-doc",
      icon: "cloud",
      label: "Prior transfer assessment history",
      source: "DataGO",
      retrievedDate: "Retrieved 2 hours ago",
    },
    {
      id: "pattern-match-doc",
      icon: "badge-check",
      label: "Pattern match confidence report",
      source: "Sentinel pattern register",
      retrievedDate: "Retrieved 2 hours ago",
    },
  ],
  history: [
    {
      id: "submitted",
      date: "2 hours ago",
      actor: "You",
      description: "Request submitted from New Request intake.",
    },
    {
      id: "matched",
      date: "2 hours ago",
      actor: "Sentinel",
      description:
        "Matched to Data Usage – Marketing / Loyalty pattern with 92% confidence.",
    },
    {
      id: "risk-assessed",
      date: "1 hour ago",
      actor: "Sentinel",
      description: "Risk assessment completed — Low risk, approve with conditions.",
    },
    {
      id: "data-owner-confirmed",
      date: "45 minutes ago",
      actor: "Data Owner",
      description: "Confirmed dataset scope and classification.",
    },
    {
      id: "privacy-review-started",
      date: "10 minutes ago",
      actor: "Privacy Review",
      description: "Privacy review started — residency conditions being validated.",
    },
  ],
};

