// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type { Assessment, ApprovalStep } from "@/models/assessment";
import { APPROVAL_PATH, ASSESSMENT } from "@/mocks/assessment.mock";

export async function getAssessment(): Promise<Assessment> {
  return ASSESSMENT;
}

export async function getApprovalPath(): Promise<ApprovalStep[]> {
  return APPROVAL_PATH;
}
