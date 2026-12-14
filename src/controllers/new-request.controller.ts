// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type { NewRequestScenario } from "@/models/new-request";
import { NEW_REQUEST_SCENARIO } from "@/mocks/new-request.mock";

export async function getNewRequestScenario(): Promise<NewRequestScenario> {
  return NEW_REQUEST_SCENARIO;
}
