import Link from "next/link";
import { ChevronRight, ExternalLink, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG, canonicalUrl, type Region } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OfficialSource {
  label: string;
  url: string;
}

export interface RelatedLink {
  href: string;
  label: string;
  description: string;
}

interface ToolLayoutProps {
  title: string;
  subtitle: string;
  region: Region;
  badge: string;
  adSlotPrefix: string;
  canonicalPath?: string;
  parentBreadcrumb?: { name: string; href: string };
  sources?: OfficialSource[];
  relatedLinks?: RelatedLink[];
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
  parentBreadcrumb,
  sources,
  relatedLinks,
  children,
  guideContent,
  faqs,
}: ToolLayoutProps) {
  const pageUrl = canonicalPath ? canonicalUrl(canonicalPath) : SITE_CONFIG.url;

  const breadcrumbItems = parentBreadcrumb
    ? [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: parentBreadcrumb.name,
          item: canonicalUrl(parentBreadcrumb.href),
        },
        { "@type": "ListItem", position: 3, name: title, item: pageUrl },
      ]
    : [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: title, item: pageUrl },
      ];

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
      itemListElement: breadcrumbItems,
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
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 print:hidden"
      >
        <Link href="/" className="hover:text-emerald-700">
          Home
        </Link>
        {parentBreadcrumb && (
          <>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link href={parentBreadcrumb.href} className="hover:text-emerald-700">
              {parentBreadcrumb.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="text-slate-800">{title}</span>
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
        <article className="space-y-5 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs lg:col-span-2 sm:p-8">
          {guideContent}
          {relatedLinks && relatedLinks.length > 0 && (
            <div className="mt-6 border-t border-stone-200 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Related Calculators &amp; Guides
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5 transition hover:border-emerald-400 hover:bg-emerald-50/50"
                  >
                    <p className="text-xs font-bold text-[#0B132B] group-hover:text-emerald-800">
                      {item.label} →
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {sources && sources.length > 0 && (
            <div className="mt-6 border-t border-stone-200 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Official Tax Authorities &amp; Primary Sources
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline"
                    >
                      {src.label}
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <aside className="space-y-6">
          <AdSlot slotId={`${adSlotPrefix}-sidebar`} format="rectangle" />
          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs">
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
