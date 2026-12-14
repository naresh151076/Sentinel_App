// Controller: aggregates the data the workspace shell needs in one call.
import { getNavGroups } from "@/controllers/navigation.controller";
import { getCurrentUser } from "@/controllers/user.controller";
import type { ShellData } from "@/models/shell";

export async function getShellData(): Promise<ShellData> {
  const [navGroups, user] = await Promise.all([getNavGroups(), getCurrentUser()]);
  return { navGroups, user };
}
