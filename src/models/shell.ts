import type { NavGroupData } from "@/models/navigation";
import type { CurrentUser } from "@/models/user";

/** Everything the workspace chrome (sidebar + topbar) needs to render. */
export interface ShellData {
  navGroups: NavGroupData[];
  user: CurrentUser;
}
