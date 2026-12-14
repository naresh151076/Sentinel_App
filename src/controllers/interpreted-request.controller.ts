// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type { InterpretedRequest } from "@/models/interpreted-request";
import { INTERPRETED_REQUEST } from "@/mocks/interpreted-request.mock";

export async function getInterpretedRequest(): Promise<InterpretedRequest> {
  return INTERPRETED_REQUEST;
}
