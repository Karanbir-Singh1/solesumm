import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, ExternalLink, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG, canonicalUrl } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide Not Found",
      robots: { index: false, follow: true },
    };
  }
  return buildPageMetadata({
    title: guide.metaTitle,
    socialTitle: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.datePublished,
    modifiedTime: guide.lastModified,
  });
}

function countGuideWords(sections: Array<{ paragraphs: string[]; bullets?: string[] }>): number {
  return sections.reduce((sum, s) => {
    const pWords = s.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
    const bWords = (s.bullets ?? []).join(" ").split(/\s+/).filter(Boolean).length;
    return sum + pWords + bWords;
  }, 0);
}

function estimateReadMinutes(words: number): number {
  return Math.max(2, Math.ceil(words / 200));
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const pageUrl = canonicalUrl(`/guides/${guide.slug}`);
  const wordCount = countGuideWords(guide.sections);
  const readMinutes = estimateReadMinutes(wordCount);
  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const officialSources =
    guide.region === "us"
      ? [
          {
            label: "IRS Self-Employed Individuals Tax Center",
            href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center",
          },
          {
            label: "IRS Estimated Taxes (Form 1040-ES)",
            href: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes",
          },
        ]
      : guide.region === "uk"
        ? [
            {
              label: "GOV.UK Self Assessment Tax Returns (HMRC)",
              href: "https://www.gov.uk/self-assessment-tax-returns",
            },
            {
              label: "GOV.UK Income Tax Rates & Personal Allowances",
              href: "https://www.gov.uk/income-tax-rates",
            },
          ]
        : [
            {
              label: "IRS Self-Employed Individuals Tax Center (US)",
              href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center",
            },
            {
              label: "GOV.UK Expenses if You Are Self-Employed (UK)",
              href: "https://www.gov.uk/expenses-if-youre-self-employed",
            },
          ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      image: `${SITE_CONFIG.url}/solesum-logo.jpg`,
      url: pageUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      inLanguage: "en",
      wordCount,
      datePublished: guide.datePublished,
      dateModified: guide.lastModified,
      citation: officialSources.map((s) => s.href),
      author: {
        "@type": "Organization",
        name: SITE_CONFIG.editorialTeam,
        url: `${SITE_CONFIG.url}/editorial-policy`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.url}/solesum-logo.jpg`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_CONFIG.url}/guides` },
        { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={schemas} />

      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/guides" className="hover:text-emerald-700">
          Guides
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate text-slate-700">{guide.title}</span>
      </nav>

      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-800">
            {guide.badge}
          </span>
          <span className="text-slate-500">{readMinutes} min read</span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            {SITE_CONFIG.editorialTeam} · Updated {guide.lastModified}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{guide.description}</p>
      </header>

      <AdSlot slotId={`guide-${guide.slug}-top`} format="horizontal" className="mb-8" />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Run Your Own Numbers
          </p>
          <p className="mt-0.5 text-sm font-medium text-slate-800">
            Use our free interactive calculator to estimate your figures locally in your browser.
          </p>
        </div>
        <Link
          href={guide.relatedToolHref}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
        >
          {guide.relatedToolLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-slate-600">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="border-t border-slate-200 pt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Official Government Sources &amp; Verification
          </h2>
          <ul className="mt-3 space-y-2 text-xs">
            {officialSources.map((src) => (
              <li key={src.href}>
                <a
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                >
                  {src.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            For general educational planning only—verify specific filing obligations with a
            qualified CPA or UK Chartered Accountant.{" "}
            <Link href="/editorial-policy" className="font-semibold text-emerald-700 hover:underline">
              Read our Editorial &amp; Correction Policy
            </Link>
            .
          </p>
        </section>
      </article>

      {relatedGuides.length > 0 && (
        <section className="mt-8 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B132B]">
            Related US &amp; UK Guides
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                className="group rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 transition hover:border-emerald-400 hover:bg-emerald-50/50"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  {rel.badge}
                </span>
                <p className="mt-1 text-xs font-bold leading-snug text-[#0B132B] group-hover:text-emerald-800">
                  {rel.metaTitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8">
        <AffiliateCard region={guide.region} />
      </div>
    </div>
  );
}
