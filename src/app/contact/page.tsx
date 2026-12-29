import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact SoleSum",
  description:
    "Get in touch with the SoleSum team for calculator feedback, tax threshold updates, or partnership inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Contact Us</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          Have a suggestion for a new US or UK freelancer calculator, spotted a tax threshold
          update, or want to reach out regarding partnerships? Send us an email and we will get
          back to you promptly.
        </p>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <Mail className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Email
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm font-bold text-slate-900 hover:text-emerald-700"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          Please note: We cannot provide personalized tax, accounting, or legal advice via email.
        </p>
      </article>
    </div>
  );
}
