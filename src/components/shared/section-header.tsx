import type { ReactNode } from "react";

/**
 * Title row for a group of content that sits directly on the canvas (not
 * inside a Card — inside a Card use CardHeader/CardTitle instead).
 */
export function SectionHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="type-section">{title}</h2>
      {action}
    </div>
  );
}

/** Vertical stack for a SectionHeader + its content. */
export function Section({ children }: { children: ReactNode }) {
  return <section className="flex flex-col gap-3">{children}</section>;
}
