import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { GUIDES, getGuideBySlug } from "@/lib/guides";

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
  if (!guide) return { title: "Guide Not Found" };
  return {
    title: guide.title,
    description: guide.description,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/guides" className="hover:text-emerald-700">
          Guides
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-slate-700">{guide.title}</span>
      </nav>

      <header className="mb-6">
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-800">
            {guide.badge}
          </span>
          <span className="text-slate-500">{guide.readTime}</span>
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
            Use our free interactive calculator to estimate your exact figures in seconds.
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
      </article>

      <div className="mt-8">
        <AffiliateCard region={guide.region} />
      </div>
    </div>
  );
}
