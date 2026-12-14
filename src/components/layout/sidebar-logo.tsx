import Link from "next/link";
import { BrandLockup } from "@/components/layout/brand-lockup";
import { BrandMark } from "@/components/ui/brand-mark";
import { BRAND_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";

/**
 * Expanded: full SG logo + Sentinel. Collapsed rail: the SG emblem alone,
 * sized and placed exactly where the logo's own square sits, so expanding
 * reads as the wordmark revealing itself rather than a swap.
 */
export function SidebarLogo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex min-w-0 items-center pl-5">
      {collapsed ? (
        <Link
          href={ROUTES.home}
          aria-label={`${BRAND_COPY.owner} ${BRAND_COPY.product}`}
          className="rounded-tile outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <BrandMark kind="emblem" size="sm" />
        </Link>
      ) : (
        <BrandLockup />
      )}
    </div>
  );
}
