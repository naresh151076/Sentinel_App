import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Official Société Générale artwork, shown exactly as supplied. Each asset
 * has a light-surface and a dark-surface original; the theme picks which one
 * is visible (CSS only, so no flash and no hydration mismatch).
 */
const BRAND_ASSETS = {
  logo: { light: "/logo_dark.svg", dark: "/logo_white.svg" },
  emblem: { light: "/sg_mark.svg", dark: "/sg_mark_white.svg" },
} as const;

const brandMarkVariants = cva("w-auto shrink-0", {
  variants: {
    kind: { logo: "h-6", emblem: "" },
    size: { sm: "", md: "" },
  },
  compoundVariants: [
    { kind: "emblem", size: "sm", className: "size-6" },
    { kind: "emblem", size: "md", className: "size-7" },
  ],
  defaultVariants: { kind: "logo", size: "sm" },
});

type BrandMarkProps = VariantProps<typeof brandMarkVariants> & { className?: string };

export function BrandMark({ kind = "logo", size, className }: BrandMarkProps) {
  const asset = BRAND_ASSETS[kind ?? "logo"];
  const classes = cn(brandMarkVariants({ kind, size }), className);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- official brand asset, shown as-is */}
      <img src={asset.light} alt="" className={cn(classes, "dark:hidden")} />
      {/* eslint-disable-next-line @next/next/no-img-element -- official brand asset, shown as-is */}
      <img src={asset.dark} alt="" className={cn(classes, "hidden dark:block")} />
    </>
  );
}
