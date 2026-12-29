import { SITE_CONFIG } from "@/lib/site";

interface AdSlotProps {
  slotId: string;
  format?: "horizontal" | "rectangle" | "in-article";
  className?: string;
}

/**
 * Reusable CLS-safe advertisement container.
 * Intentionally disabled (returns null) until Google AdSense is formally approved
 * and a valid publisher ID + ad slot IDs are configured in SITE_CONFIG.
 *
 * Pre-application compliance: No visible ad placeholders, no unapproved scripts,
 * and no fabricated publisher credentials are rendered.
 */
export function AdSlot({ slotId, format = "horizontal", className = "" }: AdSlotProps) {
  if (!SITE_CONFIG.adsEnabled || !SITE_CONFIG.adsensePublisherId) {
    return null;
  }

  const minHeightClass =
    format === "horizontal"
      ? "min-h-[90px]"
      : format === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[120px]";

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`print:hidden ${minHeightClass} ${className}`}
    />
  );
}
