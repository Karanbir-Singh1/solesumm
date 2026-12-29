import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import type { Region } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ToolLayoutProps {
  title: string;
  subtitle: string;
  region: Region;
  badge: string;
  adSlotPrefix: string;
  children: React.ReactNode;
  guideContent: React.ReactNode;
  faqs: FaqItem[];
}

export function ToolLayout({
  title,
  subtitle,
  region,
  badge,
  adSlotPrefix,
  children,
  guideContent,
  faqs,
}: ToolLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500 print:hidden"
      >
        <Link href="/" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-700">{title}</span>
      </nav>

      <header className="mb-6 print:hidden">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          {badge}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-slate-600">{subtitle}</p>
      </header>

      <AdSlot slotId={`${adSlotPrefix}-top`} format="horizontal" className="mb-6" />

      <div className="mb-8">{children}</div>

      <div className="mb-8">
        <AffiliateCard region={region} />
      </div>

      <AdSlot slotId={`${adSlotPrefix}-mid`} format="in-article" className="mb-8" />

      <div className="grid gap-8 lg:grid-cols-3 print:hidden">
        <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2 sm:p-8">
          {guideContent}
        </article>

        <aside className="space-y-6">
          <AdSlot slotId={`${adSlotPrefix}-sidebar`} format="rectangle" />
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Frequently Asked Questions
            </h2>
            <dl className="mt-4 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <dt className="text-sm font-semibold text-slate-900">{faq.question}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-slate-600">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
