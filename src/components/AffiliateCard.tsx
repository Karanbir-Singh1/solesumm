import { ArrowUpRight, Sparkles } from "lucide-react";
import { AFFILIATE_OFFERS, type Region } from "@/lib/site";

interface AffiliateCardProps {
  region: Region;
  heading?: string;
}

export function AffiliateCard({
  region,
  heading = "Recommended Tools to Automate Your Taxes & Invoices",
}: AffiliateCardProps) {
  const offers = AFFILIATE_OFFERS.filter(
    (offer) => region === "both" || offer.region === region || offer.region === "both"
  ).slice(0, 2);

  return (
    <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 print:hidden">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          <span>{heading}</span>
        </div>
        <span className="text-[11px] font-medium text-emerald-700/80">
          Partner Disclosure: We may earn a commission at no extra cost to you.
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col justify-between rounded-xl border border-emerald-100 bg-white p-4 shadow-xs"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{offer.name}</h3>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  {offer.badge}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-700">{offer.tagline}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {offer.description}
              </p>
            </div>
            <a
              href={offer.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              {offer.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
