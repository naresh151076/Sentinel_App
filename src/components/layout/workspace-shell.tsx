"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { PanelProvider, PanelSlot } from "@/components/layout/panel-context";
import { TrailProvider } from "@/components/layout/page-trail";
import { Sidebar, SidebarDrawer } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { SHELL_BREAKPOINTS } from "@/constants/design-tokens";
import { useBreakpoint } from "@/lib/use-media-query";
import type { ShellData } from "@/models/shell";

/**
 * App chrome: grey sidebar | white canvas (topbar + page) | optional grey
 * context panel. Separation comes from surface tone, not borders.
 *
 * lg+: the white canvas is an inset sheet with rounded corners; the grey
 * chrome flows around it (sidebar, the thin frame, docked panel) so the
 * working area reads as one premium surface. Below lg it is full-bleed.
 *
 *   lg+      sidebar rail — pinned open (default) or collapsed to icons,
 *            expanding over the page on hover/focus; choice persists
 *   below    sidebar lives in a left drawer, opened from the topbar; it
 *            closes itself on navigation or when the screen grows to lg
 *
 * Uses dynamic viewport height so mobile browser bars never clip the page.
 */
export function WorkspaceShell({
  shell,
  children,
}: {
  shell: ShellData;
  children: ReactNode;
}) {
  const navItems = shell.navGroups.flatMap((group) => group.items);
  const pathname = usePathname();
  const hasRail = useBreakpoint(SHELL_BREAKPOINTS.sidebar);
  // Drawer state is tied to the path it was opened on: navigating closes it.
  const [drawer, setDrawer] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const drawerOpen = drawer.open && drawer.path === pathname && !hasRail;

  return (
    <PanelProvider>
      <TrailProvider>
        <div className="flex h-dvh overflow-hidden bg-canvas lg:bg-sidebar">
          <Sidebar navGroups={shell.navGroups} user={shell.user} />
          <SidebarDrawer
            navGroups={shell.navGroups}
            user={shell.user}
            open={drawerOpen}
            onOpenChange={(open) => setDrawer({ open, path: pathname })}
          />
          <div className="flex min-w-0 flex-1 flex-col bg-canvas lg:my-3 lg:mr-3 lg:overflow-hidden lg:rounded-canvas">
            <Topbar
              navItems={navItems}
              onOpenNav={() => setDrawer({ open: true, path: pathname })}
            />
            <div className="flex min-h-0 flex-1 overflow-hidden">
              {children}
            </div>
          </div>
          <PanelSlot />
        </div>
      </TrailProvider>
    </PanelProvider>
  );
}
