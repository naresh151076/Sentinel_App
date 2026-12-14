import type { IconName } from "@/models/icon";

export type NavGroup = "workspace" | "knowledge";

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
  group: NavGroup;
}

export interface NavGroupData {
  group: NavGroup;
  label: string;
  items: NavItem[];
}

/** Entry in the account menu (sidebar footer). */
export interface AccountMenuItem {
  id: string;
  label: string;
  icon: IconName;
  href?: string;
}
