"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cva } from "class-variance-authority";
import { Icon } from "@/components/ui/icon";
import { isActiveRoute } from "@/lib/navigation";
import type { NavItem } from "@/models/navigation";

/**
 * Nav item. Active state = the row lifts to a white tile on the grey
 * sidebar, the icon turns SG red and the label turns black. Hover previews
 * the same tile at half strength. No rails, no borders. On the collapsed
 * rail the label fades out and the icon (with its white tile) stays put.
 */
const navItemVariants = cva(
  "flex items-center gap-3 overflow-hidden rounded-pill px-2.5 py-2.5 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      active: {
        true: "bg-surface font-semibold text-ink",
        false: "font-medium text-muted-foreground hover:bg-surface/60 hover:text-ink",
      },
    },
  },
);

const navIconVariants = cva(
  "flex shrink-0 items-center justify-center transition-colors [&_svg]:size-[1.125rem]",
  {
    variants: {
      active: {
        true: "text-primary",
        false: "",
      },
    },
  },
);

const navLabelVariants = cva("transition-opacity duration-150", {
  variants: { collapsed: { true: "opacity-0", false: "opacity-100" } },
});

export function SidebarNavItem({
  item,
  allItems,
  collapsed = false,
}: {
  item: NavItem;
  allItems: NavItem[];
  collapsed?: boolean;
}) {
  const pathname = usePathname();
  const active = isActiveRoute(allItems, pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      aria-label={collapsed ? item.label : undefined}
      className={navItemVariants({ active })}
    >
      <span className={navIconVariants({ active })}>
        <Icon name={item.icon} />
      </span>
      <span className={navLabelVariants({ collapsed })}>{item.label}</span>
    </Link>
  );
}
