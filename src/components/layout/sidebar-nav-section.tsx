"use client";

import { cva } from "class-variance-authority";
import { SidebarNavItem } from "@/components/layout/sidebar-nav-item";
import type { NavItem } from "@/models/navigation";

/** Group label; on the collapsed rail it gives way to a short rule-free gap. */
const groupLabelVariants = cva(
  "type-eyebrow h-4 overflow-hidden px-2.5 whitespace-nowrap text-muted-foreground transition-opacity duration-150",
  { variants: { collapsed: { true: "opacity-0", false: "opacity-100" } } },
);

export function SidebarNavSection({
  label,
  items,
  allItems,
  collapsed = false,
}: {
  label: string;
  items: NavItem[];
  /** Full nav list, used for longest-prefix active matching. */
  allItems: NavItem[];
  collapsed?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={groupLabelVariants({ collapsed })} aria-hidden={collapsed}>
        {label}
      </div>
      <nav className="flex flex-col gap-0.5" aria-label={label}>
        {items.map((item) => (
          <SidebarNavItem
            key={item.href}
            item={item}
            allItems={allItems}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </div>
  );
}
