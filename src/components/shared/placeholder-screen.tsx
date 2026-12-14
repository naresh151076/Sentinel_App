import { Construction } from "lucide-react";
import { IconTile } from "@/components/ui/icon-tile";

/** Holding screen for routes that exist in the IA but are not yet designed. */
export function PlaceholderScreen({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="flex flex-1 items-center justify-center overflow-y-auto p-8">
      <div className="flex max-w-md flex-col items-center gap-3 text-center">
        <IconTile tone="neutral" size="lg" shape="circle">
          <Construction />
        </IconTile>
        <h1 className="type-title">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </main>
  );
}
