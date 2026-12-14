// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import type { InterpretedRequest } from "@/models/interpreted-request";

export const INTERPRETED_REQUEST: InterpretedRequest = {
  fields: [
    { id: "dataset", label: "Dataset", value: "FR retail card transactions" },
    { id: "owner", label: "Data owner", value: "Retail Banking FR" },
    { id: "classification", label: "Classification", value: "C2 · personal data" },
    { id: "residency", label: "Residency", value: "R2 · EEA" },
    { id: "purpose", label: "Purpose", value: "Loyalty segmentation model" },
    { id: "application", label: "Application", value: "CRM Loyalty Hub" },
    { id: "pseudonymisation", label: "Pseudonymisation" },
  ],
  pattern: {
    name: "Data Usage — Marketing / Loyalty",
    preApproved: true,
    confidencePercent: 92,
    approvalPath: ["Data owner", "Privacy review", "DUA review"],
  },
  sources: [
    { id: "data-catalogue", label: "Data Catalogue", detail: "2 datasets" },
    { id: "app-catalogue", label: "Application Catalogue", detail: "1 application" },
    { id: "datago", label: "DataGO", detail: "3 similar approvals" },
    { id: "sgi", label: "SGI Reference", detail: "Initiative context" },
  ],
};
