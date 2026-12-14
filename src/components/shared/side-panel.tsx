"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { usePanel } from "@/components/layout/panel-context";

export interface SidePanelSection {
  id: string;
  title: string;
  /** Optional count shown next to the section title. */
  count?: number;
  /** `attention` turns the count red and flags the topbar toggle. */
  tone?: "default" | "attention";
  content: ReactNode;
}

interface SidePanelProps {
  title: string;
  sections: SidePanelSection[];
  /** Open on arrival where the panel docks (xl+). Never auto-opens as a sheet. */
  defaultOpen?: boolean;
  /** Pinned below the sections (e.g. primary actions). */
  footer?: ReactNode;
}

/**
 * SidePanel — the one context-panel pattern. Grey (like the sidebar), every
 * section fully expanded, opened/closed from the topbar. Render it anywhere
 * in a page:
 *   xl+      docks full height at the app's right edge
 *   below    slides over the page as a sheet (full width on phones)
 */
export function SidePanel({ title, sections, defaultOpen = false, footer }: SidePanelProps) {
  const { register, unregister, open, setOpen, docked, slot } = usePanel();
  const attention = sections.some(
    (section) => section.tone === "attention" && (section.count ?? 0) > 0,
  );

  useEffect(() => {
    register({ title, attention, defaultOpen });
  }, [register, title, attention, defaultOpen]);

  useEffect(() => unregister, [unregister]);

  const body = (
    <>
      <div className="flex h-16 shrink-0 items-center justify-between px-4 md:px-6">
        {docked ? (
          <h2 className="type-section">{title}</h2>
        ) : (
          <SheetTitle className="type-section text-ink">{title}</SheetTitle>
        )}
        <Button
          variant="ghost"
          size="icon-touch"
          aria-label={`Close ${title}`}
          onClick={() => setOpen(false)}
        >
          <X />
        </Button>
      </div>

      <div className="scrollbar-hide flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 pb-6 md:px-6">
        {sections.map((section) => (
          <section key={section.id} className="flex flex-col gap-3">
            <h3 className="flex items-center gap-2 type-eyebrow text-muted-foreground">
              {section.title}
              {section.count !== undefined ? (
                <Badge variant={section.tone === "attention" ? "attention" : "neutral"}>
                  {section.count}
                </Badge>
              ) : null}
            </h3>
            {section.content}
          </section>
        ))}
      </div>

      {footer ? <div className="shrink-0 px-4 pt-2 pb-6 md:px-6">{footer}</div> : null}
    </>
  );

  if (!docked) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" tone="chrome" size="panel" showCloseButton={false}>
          {body}
        </SheetContent>
      </Sheet>
    );
  }

  if (!slot || !open) return null;

  return createPortal(
    <aside
      aria-label={title}
      className="flex h-full w-96 flex-col bg-sidebar animate-in fade-in slide-in-from-right-4 duration-200"
    >
      {body}
    </aside>,
    slot,
  );
}
