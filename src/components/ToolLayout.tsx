import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG, canonicalUrl, type Region } from "@/lib/site";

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
  canonicalPath?: string;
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
  canonicalPath,
  children,
  guideContent,
  faqs,
}: ToolLayoutProps) {
  const pageUrl = canonicalPath ? canonicalUrl(canonicalPath) : SITE_CONFIG.url;

  const schemas: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: title,
      description: subtitle,
      url: pageUrl,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: region === "uk" ? "GBP" : "USD",
      },
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: title, item: pageUrl },
      ],
    },
  ];

  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={schemas} />

      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500 print:hidden"
      >
        <Link href="/" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-slate-700">{title}</span>
      </nav>

      <header className="mb-6 print:hidden">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            {badge}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            Reviewed by {SITE_CONFIG.editorialTeam} · Updated {SITE_CONFIG.lastReviewed}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-slate-600">{subtitle}</p>
      </header>

      <AdSlot slotId={`${adSlotPrefix}-top`} format="horizontal" className="mb-6" />

      <div className="mb-8">{children}</div>

      <p className="mb-8 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600 print:hidden">
        <strong className="text-slate-900">Planning Estimate Only:</strong> All calculations run
        locally in your browser (we never store your financial inputs). Results are estimates for
        educational planning and do not replace advice from a qualified CPA or UK Chartered
        Accountant.{" "}
        <Link href="/disclaimer" className="font-semibold text-emerald-700 hover:underline">
          Read full disclaimer
        </Link>
        .
      </p>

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
                <div
                  key={faq.question}
                  className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="text-sm font-semibold text-slate-900">{faq.question}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-slate-600">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
