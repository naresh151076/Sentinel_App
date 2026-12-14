import type { NavItem } from "@/models/navigation";

/** Longest-prefix match of the current pathname against the nav items. */
export function getActiveNavItem(
  items: NavItem[],
  pathname: string,
): NavItem | undefined {
  const matches = items.filter((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );
  return matches.sort((a, b) => b.href.length - a.href.length)[0];
}

export function isActiveRoute(
  items: NavItem[],
  pathname: string,
  href: string,
): boolean {
  return getActiveNavItem(items, pathname)?.href === href;
}

export function getPageTitle(items: NavItem[], pathname: string): string {
  return getActiveNavItem(items, pathname)?.label ?? "Sentinel";
}

/**
 * The parent section for a second-level route (e.g. /requests/abc → "My
 * requests"), or undefined on first-level pages, which get no breadcrumb.
 */
export function getParentNavItem(items: NavItem[], pathname: string): NavItem | undefined {
  const match = getActiveNavItem(items, pathname);
  return match && match.href !== pathname ? match : undefined;
}
