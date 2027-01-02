import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact the SoleSum editorial team to report US or UK tax threshold updates, suggest a new freelancer calculator, or inquire about partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-stone-200/90 bg-white p-8 shadow-xs">
        <header className="space-y-2 border-b border-stone-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B132B]">Contact Us</h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Have a suggestion for a new US or UK freelancer calculator, spotted a tax threshold
            change, or want to reach out regarding editorial or partnership inquiries? We review
            every message directly.
          </p>
        </header>

        <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4">
          <Mail className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Editorial &amp; Support Email
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm font-bold text-[#0B132B] hover:text-emerald-700"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#0B132B]">
            Reporting a Tax Calculation or Content Update
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            To help us verify corrections quickly under our{" "}
            <Link href="/editorial-policy" className="font-semibold text-emerald-700 hover:underline">
              Editorial &amp; Correction Policy
            </Link>
            , please include the calculator URL, the tax year selected, the inputs used, and a link
            to the relevant IRS, state tax agency, or HMRC/GOV.UK publication.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#0B132B]">Security Disclosures</h2>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>
              To report a security vulnerability, email <code>{SITE_CONFIG.email}</code> with the
              subject <strong>[SECURITY]</strong>. Our disclosure details are also published at{" "}
              <a
                href="/.well-known/security.txt"
                className="font-semibold text-emerald-700 hover:underline"
              >
                /.well-known/security.txt
              </a>
              .
            </span>
          </p>
        </section>

        <p className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#0B132B]">Please note:</strong> We cannot provide personalized
          tax, accounting, or legal advice via email. Review our{" "}
          <Link href="/disclaimer" className="font-semibold text-emerald-700 hover:underline">
            Financial &amp; Tax Disclaimer
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="font-semibold text-emerald-700 hover:underline">
            Privacy Policy
          </Link>{" "}
          or learn more{" "}
          <Link href="/about" className="font-semibold text-emerald-700 hover:underline">
            About SoleSum
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
