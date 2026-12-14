"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, HelpCircle, PanelRight } from "lucide-react";
import { BrandMark } from "@/components/ui/brand-mark";
import { Button } from "@/components/ui/button";
import { usePanel } from "@/components/layout/panel-context";
import { useTrail } from "@/components/layout/page-trail";
import { ACCOUNT_COPY } from "@/constants/copy";
import { getParentNavItem } from "@/lib/navigation";
import type { NavItem } from "@/models/navigation";

/**
 * Topbar.
 *   below lg   the SG emblem is the menu button (opens the nav drawer)
 *   all        breadcrumb only on second-level routes ("Parent / title");
 *              first-level pages show none
 * Right: utility icons + the context-panel toggle when the page has one;
 * a red dot flags attention while the panel is closed.
 */
export function Topbar({
  navItems,
  onOpenNav,
}: {
  navItems: NavItem[];
  onOpenNav: () => void;
}) {
  const pathname = usePathname();
  // First-level pages (every nav item) get no breadcrumb — the sidebar
  // already says where you are. Deeper routes show "Parent / title".
  const parent = getParentNavItem(navItems, pathname);
  const { title: trail } = useTrail();
  const { registration, open, setOpen } = usePanel();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-1 px-1.5 md:h-16 md:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-1">
        {/* Below lg the SG emblem is the menu: tap it to open the nav drawer. */}
        <Button
          variant="ghost"
          size="icon-touch"
          className="lg:hidden"
          aria-label={ACCOUNT_COPY.openMenu}
          onClick={onOpenNav}
        >
          <BrandMark kind="emblem" size="md" />
        </Button>

        {parent ? (
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-2 px-1 text-sm"
          >
            <Link
              href={parent.href}
              className="shrink-0 text-muted-foreground transition-colors hover:text-ink"
            >
              {parent.label}
            </Link>
            {trail ? (
              <>
                <span className="text-muted-foreground" aria-hidden="true">
                  /
                </span>
                <span className="truncate font-semibold text-ink">{trail}</span>
              </>
            ) : null}
          </nav>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="icon-touch" aria-label="Notifications">
          <Bell />
        </Button>
        <Button
          variant="ghost"
          size="icon-touch"
          className="hidden sm:inline-flex"
          aria-label="Help"
        >
          <HelpCircle />
        </Button>
        {registration && !open ? (
          <Button
            variant="ghost"
            size="icon-touch"
            className="relative"
            aria-label={`Open ${registration.title}`}
            onClick={() => setOpen(true)}
          >
            <PanelRight />
            {registration.attention ? (
              <span className="absolute top-2 right-2 size-2 rounded-full bg-primary" />
            ) : null}
          </Button>
        ) : null}
      </div>
    </header>
  );
}
