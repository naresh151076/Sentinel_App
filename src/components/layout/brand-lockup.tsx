import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { BRAND_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";

/**
 * Brand lockup (sidebar / nav drawer): the official Société Générale logo,
 * unaltered, with "Sentinel" beneath it as a product of SG. The product
 * name starts under the SG wordmark so the two read as one stacked lockup.
 * Below lg the topbar shows the SG emblem alone (it opens the nav drawer).
 */
export function BrandLockup() {
  return (
    <Link
      href={ROUTES.home}
      aria-label={`${BRAND_COPY.owner} ${BRAND_COPY.product}`}
      className="flex flex-col gap-1.5 rounded-tile outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <BrandMark kind="logo" />
      <span className="pl-7.5 font-heading text-base leading-none font-semibold tracking-tight text-ink">
        {BRAND_COPY.product}
      </span>
    </Link>
  );
}
