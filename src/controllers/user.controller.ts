// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import type { CurrentUser } from "@/models/user";
import { MOCK_CURRENT_USER } from "@/mocks/user.mock";

export async function getCurrentUser(): Promise<CurrentUser> {
  return MOCK_CURRENT_USER;
}
