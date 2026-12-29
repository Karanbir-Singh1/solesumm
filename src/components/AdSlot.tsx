interface AdSlotProps {
  slotId: string;
  format?: "horizontal" | "rectangle" | "in-article";
  className?: string;
}

/**
 * CLS-safe ad container ready for Google AdSense or Journey by Mediavine.
 * Once approved, replace the placeholder box with your <ins className="adsbygoogle" ... />
 * snippet and load the AdSense script in src/app/layout.tsx.
 */
export function AdSlot({ slotId, format = "horizontal", className = "" }: AdSlotProps) {
  const heightClass =
    format === "horizontal"
      ? "min-h-[90px]"
      : format === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[120px]";

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`print:hidden ${className}`}
    >
      <div
        className={`flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/80 px-4 py-3 text-center ${heightClass}`}
      >
        <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </span>
        <span className="mt-1 text-xs text-slate-400">
          AdSense / Mediavine Slot ({slotId})
        </span>
      </div>
    </aside>
  );
}
