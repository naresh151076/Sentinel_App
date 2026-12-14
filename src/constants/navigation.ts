import { ROUTES } from "@/constants/routes";
import type { ThemeId } from "@/constants/design-tokens";
import type { IconName } from "@/models/icon";
import type { AccountMenuItem, NavGroup, NavItem } from "@/models/navigation";

export const NAV_GROUP_LABELS: Record<NavGroup, string> = {
  workspace: "Workspace",
  knowledge: "Knowledge",
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: ROUTES.home,
    icon: "home",
    group: "workspace",
  },
  {
    label: "New request",
    href: ROUTES.newRequest,
    icon: "plus",
    group: "workspace",
  },
  {
    label: "My requests",
    href: ROUTES.myRequests,
    icon: "file-text",
    group: "workspace",
  },
  {
    label: "Assessments",
    href: ROUTES.assessments,
    icon: "clipboard-check",
    group: "workspace",
  },
  {
    label: "Monitoring",
    href: ROUTES.monitoring,
    icon: "activity",
    group: "workspace",
  },
  {
    label: "Patterns library",
    href: ROUTES.patternsLibrary,
    icon: "layout-template",
    group: "knowledge",
  },
  {
    label: "Policies & controls",
    href: ROUTES.policiesAndControls,
    icon: "shield-check",
    group: "knowledge",
  },
  {
    label: "Reports",
    href: ROUTES.reports,
    icon: "bar-chart-3",
    group: "knowledge",
  },
];

/** Account menu (opened from the user row in the sidebar). */
export const ACCOUNT_MENU: AccountMenuItem[] = [
  { id: "profile", label: "Profile", icon: "user" },
  { id: "preferences", label: "Preferences", icon: "settings" },
  { id: "notifications", label: "Notification settings", icon: "bell" },
  { id: "help", label: "Help & support", icon: "help-circle" },
];

/** Appearance choices in the account menu (ids match THEMES). */
export const THEME_OPTIONS: { id: ThemeId; label: string; icon: IconName }[] = [
  { id: "light", label: "Light", icon: "sun" },
  { id: "dark", label: "Dark", icon: "moon" },
  { id: "system", label: "System", icon: "laptop" },
];

export const ACCOUNT_SIGN_OUT: AccountMenuItem = {
  id: "sign-out",
  label: "Sign out",
  icon: "log-out",
};
