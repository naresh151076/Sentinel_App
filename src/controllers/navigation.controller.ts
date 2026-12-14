// Controller: navigation structure for the workspace shell.
import { NAV_GROUP_LABELS, NAV_ITEMS } from "@/constants/navigation";
import type { NavGroup, NavGroupData, NavItem } from "@/models/navigation";

const GROUP_ORDER: NavGroup[] = ["workspace", "knowledge"];

export async function getNavItems(): Promise<NavItem[]> {
  return NAV_ITEMS;
}

export async function getNavGroups(): Promise<NavGroupData[]> {
  return GROUP_ORDER.map((group) => ({
    group,
    label: NAV_GROUP_LABELS[group],
    items: NAV_ITEMS.filter((item) => item.group === group),
  }));
}
