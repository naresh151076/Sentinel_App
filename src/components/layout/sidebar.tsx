"use client";

import { useRef, useState, type FocusEvent } from "react";
import { cva } from "class-variance-authority";
import { PanelLeftClose, Pin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SidebarFooter } from "@/components/layout/sidebar-footer";
import { SidebarLogo } from "@/components/layout/sidebar-logo";
import { SidebarNavSection } from "@/components/layout/sidebar-nav-section";
import { ACCOUNT_COPY, SIDEBAR_COPY } from "@/constants/copy";
import { STORAGE_KEYS } from "@/constants/design-tokens";
import { usePersistentFlag } from "@/lib/use-persistent-flag";
import type { NavGroupData } from "@/models/navigation";
import type { CurrentUser } from "@/models/user";

interface SidebarProps {
  navGroups: NavGroupData[];
  user: CurrentUser;
}

interface SidebarContentProps extends SidebarProps {
  collapsed?: boolean;
  /** Pin control (desktop rail only). */
  pin?: { pinned: boolean; onToggle: () => void };
  onMenuOpenChange?: (open: boolean) => void;
}

/** Logo · nav groups · account. Shared by the desktop rail and the drawer. */
function SidebarContent({
  navGroups,
  user,
  collapsed = false,
  pin,
  onMenuOpenChange,
}: SidebarContentProps) {
  const allItems = navGroups.flatMap((group) => group.items);
  return (
    <>
      <div className="flex h-20 shrink-0 items-center justify-between gap-2 pr-3">
        <SidebarLogo collapsed={collapsed} />
        {pin && !collapsed ? (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={pin.pinned ? SIDEBAR_COPY.unpin : SIDEBAR_COPY.pin}
            title={pin.pinned ? SIDEBAR_COPY.unpin : SIDEBAR_COPY.pin}
            onClick={pin.onToggle}
          >
            {pin.pinned ? <PanelLeftClose /> : <Pin />}
          </Button>
        ) : null}
      </div>
      <div className="scrollbar-hide flex flex-1 flex-col gap-6 overflow-x-hidden overflow-y-auto px-3 py-2">
        {navGroups.map((group) => (
          <SidebarNavSection
            key={group.group}
            label={group.label}
            items={group.items}
            allItems={allItems}
            collapsed={collapsed}
          />
        ))}
      </div>
      <SidebarFooter user={user} collapsed={collapsed} onOpenChange={onMenuOpenChange} />
    </>
  );
}

/** Reserves layout space: full width when pinned, a slim rail when not. */
const railSlotVariants = cva(
  "relative hidden h-full shrink-0 transition-[width] duration-200 ease-out lg:block",
  {
    variants: { pinned: { true: "w-64", false: "w-16" } },
  },
);

/** The panel itself; when unpinned it expands *over* the page on hover/focus. */
const railPanelVariants = cva(
  "absolute inset-y-0 left-0 z-40 flex flex-col overflow-hidden bg-sidebar transition-[width] duration-200 ease-out",
  {
    variants: { expanded: { true: "w-64", false: "w-16" } },
  },
);

const PEEK_OPEN_DELAY = 120;
const PEEK_CLOSE_DELAY = 200;

/**
 * Desktop (lg+) navigation rail.
 *   pinned     stays expanded and takes its own space (default)
 *   unpinned   collapses to a 64px icon rail, giving the page more room;
 *              hovering or tabbing into it expands it over the page
 * The choice persists per browser.
 */
export function Sidebar(props: SidebarProps) {
  const [pinned, setPinned] = usePersistentFlag(STORAGE_KEYS.sidebarPinned, true);
  const [peek, setPeek] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const expanded = pinned || peek || menuOpen;

  function schedulePeek(next: boolean) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPeek(next), next ? PEEK_OPEN_DELAY : PEEK_CLOSE_DELAY);
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPeek(false);
  }

  function togglePin() {
    setPinned(!pinned);
    setPeek(false);
  }

  return (
    <div className={railSlotVariants({ pinned })}>
      <aside
        aria-label="Main navigation"
        data-collapsed={!expanded}
        className={railPanelVariants({ expanded })}
        onMouseEnter={() => !pinned && schedulePeek(true)}
        onMouseLeave={() => !pinned && schedulePeek(false)}
        onFocus={() => !pinned && setPeek(true)}
        onBlur={handleBlur}
      >
        <SidebarContent
          {...props}
          collapsed={!expanded}
          pin={{ pinned, onToggle: togglePin }}
          onMenuOpenChange={setMenuOpen}
        />
      </aside>
    </div>
  );
}

/** The same navigation as a left drawer — below lg, opened from the topbar. */
export function SidebarDrawer({
  open,
  onOpenChange,
  ...props
}: SidebarProps & { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" tone="chrome" size="panel" showCloseButton={false}>
        <SheetTitle className="sr-only">{ACCOUNT_COPY.openMenu}</SheetTitle>
        <SidebarContent {...props} />
      </SheetContent>
    </Sheet>
  );
}
