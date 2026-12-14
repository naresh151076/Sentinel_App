// Mock data — stands in for the real API until connectors are wired up.
// Shape is defined by the matching file in src/models/.
import type { CurrentUser } from "@/models/user";

export const MOCK_CURRENT_USER: CurrentUser = {
  name: "Amélie Martin",
  firstName: "Amélie",
  initials: "AM",
  location: "France",
  role: "Data requester",
  email: "amelie.martin@example.com",
  roles: ["Data requester", "DUA reviewer", "Data owner"],
};

