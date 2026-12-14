import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cva } from "class-variance-authority";

/**
 * Page layout primitives. Every route renders <Page> and starts with a
 * <PageHeader>. Never build page chrome by hand.
 *   <Page>             single scrolling column; container widens per tier
 *                      (80rem → 100rem at 2xl → 120rem at 3xl), then centres
 *   <Page fill>        full-height column that manages its own scrolling
 *                      (conversation screens with a pinned composer)
 * A context panel is not a layout concern: render <SidePanel> anywhere in
 * the page and it docks itself to the shell's right edge.
 */

const pageMainVariants = cva("flex min-w-0 flex-1 flex-col", {
  variants: {
    fill: {
      true: "overflow-hidden",
      false: "overflow-y-auto",
    },
  },
  defaultVariants: { fill: false },
});

const pageBodyVariants = cva("mx-auto flex w-full flex-col gap-6 px-4 pt-2 md:px-6 lg:px-8", {
  variants: {
    width: {
      default: "max-w-page 2xl:max-w-page-wide 3xl:max-w-page-huge",
      full: "max-w-none",
    },
    fill: {
      true: "min-h-0 flex-1 pb-[max(1rem,env(safe-area-inset-bottom))] md:pb-8",
      false: "pb-10",
    },
  },
  defaultVariants: { width: "default", fill: false },
});

export function Page({
  children,
  width,
  fill = false,
}: {
  children: ReactNode;
  width?: "default" | "full";
  fill?: boolean;
}) {
  return (
    <main className={pageMainVariants({ fill })}>
      <div className={pageBodyVariants({ width, fill })}>{children}</div>
    </main>
  );
}

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Inline element after the title, e.g. a status badge. */
  titleAddon?: ReactNode;
  /** Optional back link rendered above the title. */
  back?: { href: string; label: string };
  /** Right-aligned actions (buttons). */
  actions?: ReactNode;
  /** Extra content under the description (e.g. StageTrail). */
  children?: ReactNode;
}

/** Page title block — sits directly on the canvas, no container. */
export function PageHeader({
  title,
  description,
  titleAddon,
  back,
  actions,
  children,
}: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        {back ? (
          <Link
            href={back.href}
            className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-ink"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            {back.label}
          </Link>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="type-title break-words">{title}</h1>
          {titleAddon}
        </div>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
        {children}
      </div>
      {actions ? (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      ) : null}
    </header>
  );
}
