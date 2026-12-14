import type { UsagePattern } from "@/models/pattern";

export const COMMON_PATTERNS: UsagePattern[] = [
  {
    id: "data-usage",
    label: "Data usage",
    description: "Use, copy, move, or transform data",
    icon: "database",
  },
  {
    id: "cross-border-access",
    label: "Cross-border access",
    description: "Country and residency checks",
    icon: "globe",
  },
  {
    id: "cloud-migration",
    label: "Cloud migration",
    description: "Hosting and application context",
    icon: "cloud",
  },
  {
    id: "third-party-sharing",
    label: "Third-party sharing",
    description: "Beneficiary and outsourcing review",
    icon: "users",
  },
  {
    id: "ai-model-training",
    label: "AI / model training",
    description: "AI purpose and control signals",
    icon: "cpu",
  },
  {
    id: "data-retention",
    label: "Data retention",
    description: "Retention period and deletion",
    icon: "folder",
  },
  {
    id: "access-review",
    label: "Access review",
    description: "User access and recertification",
    icon: "user",
  },
];
