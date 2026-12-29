export type Region = "us" | "uk" | "both";

export interface ToolMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  region: Region;
  badge: string;
  category: "Tax" | "Pricing" | "Comparison" | "Billing";
}

export interface AffiliateOffer {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cta: string;
  href: string;
  region: Region;
  badge: string;
}

export const SITE_CONFIG = {
  name: "SoleSum",
  tagline: "Smart Tax, Rate & Money Tools for US & UK Freelancers",
  description:
    "Free tax calculators, freelance rate estimators, invoice generator, and practical money guides built for US 1099 contractors and UK sole traders.",
  url: "https://solesum.com",
  email: "hello@solesum.com",
  // Replace with your Google AdSense publisher ID once approved (e.g. "ca-pub-XXXXXXXXXXXXXXXX")
  adsensePublisherId: "",
};

export const TOOLS: ToolMeta[] = [
  {
    slug: "freelance-rate-calculator",
    title: "Freelance Hourly & Day Rate Calculator",
    shortTitle: "Freelance Rate Calculator",
    description:
      "Calculate your ideal hourly, daily, and project rate in USD ($) or GBP (£) after expenses, unpaid time off, and taxes.",
    region: "both",
    badge: "US & UK",
    category: "Pricing",
  },
  {
    slug: "us-1099-tax-calculator",
    title: "US 1099 Self-Employment & Quarterly Tax Calculator",
    shortTitle: "US 1099 Tax Calculator",
    description:
      "Estimate your 15.3% self-employment tax, federal income tax, QBI deduction, and exact IRS quarterly estimated payments.",
    region: "us",
    badge: "US Only",
    category: "Tax",
  },
  {
    slug: "uk-self-assessment-calculator",
    title: "UK Self-Assessment & National Insurance Calculator",
    shortTitle: "UK Self-Assessment Calculator",
    description:
      "Calculate UK Income Tax, Class 4 National Insurance, Personal Allowance taper, and HMRC Payments on Account for sole traders.",
    region: "uk",
    badge: "UK Only",
    category: "Tax",
  },
  {
    slug: "employee-vs-freelancer",
    title: "Employee vs. Freelancer Take-Home Pay Calculator",
    shortTitle: "Employee vs. Freelancer",
    description:
      "Compare a full-time salary (with PTO, pension/401k match & benefits) against a freelance or contract rate side by side.",
    region: "both",
    badge: "US & UK",
    category: "Comparison",
  },
  {
    slug: "invoice-generator",
    title: "Free Freelance Invoice Generator (US & UK)",
    shortTitle: "Invoice Generator",
    description:
      "Create clean, client-ready invoices with USD/GBP currency, US Sales Tax or UK VAT support, and instant PDF print/download.",
    region: "both",
    badge: "US & UK",
    category: "Billing",
  },
  {
    slug: "uk-vat-calculator",
    title: "UK VAT Calculator (Add & Remove 20% VAT)",
    shortTitle: "UK VAT Calculator",
    description:
      "Add 20% standard or 5% reduced UK VAT to quotes, or reverse-calculate VAT from gross UK client invoices.",
    region: "uk",
    badge: "UK Only",
    category: "Tax",
  },
  {
    slug: "hourly-to-salary-calculator",
    title: "Hourly to Salary & Day Rate Converter",
    shortTitle: "Hourly to Salary",
    description:
      "Convert hourly rates to annual salary or salary to hourly, daily, weekly, and monthly pay in USD ($) or GBP (£).",
    region: "both",
    badge: "US & UK",
    category: "Pricing",
  },
  {
    slug: "uk-sole-trader-vs-ltd",
    title: "UK Sole Trader vs. Limited Company Calculator",
    shortTitle: "UK Sole Trader vs. Ltd",
    description:
      "Compare UK Sole Trader Income Tax & Class 4 NI against Limited Company Corporation Tax, salary, and dividends.",
    region: "uk",
    badge: "UK Only",
    category: "Comparison",
  },
];

// Update these hrefs with your approved affiliate tracking links
export const AFFILIATE_OFFERS: AffiliateOffer[] = [
  {
    id: "quickbooks-us",
    name: "QuickBooks Solopreneur",
    tagline: "Auto-track 1099 expenses & quarterly IRS taxes",
    description:
      "Connect your bank, separate business from personal spend, and estimate Schedule C deductions automatically.",
    cta: "Try QuickBooks",
    href: "https://quickbooks.intuit.com/",
    region: "us",
    badge: "Top US Pick",
  },
  {
    id: "freeagent-uk",
    name: "FreeAgent / Xero UK",
    tagline: "MTD-ready accounting built for UK sole traders",
    description:
      "Track invoices, capture receipts, and calculate your HMRC Self-Assessment bill in real time.",
    cta: "Explore UK Accounting",
    href: "https://www.freeagent.com/",
    region: "uk",
    badge: "Top UK Pick",
  },
  {
    id: "wise-business",
    name: "Wise Business Account",
    tagline: "Get paid in USD, GBP & EUR with zero hidden FX markups",
    description:
      "Receive international client payments like a local with US routing and UK sort code details in one account.",
    cta: "Open Wise Business",
    href: "https://wise.com/business/",
    region: "both",
    badge: "Best for US & UK Clients",
  },
];

export function formatCurrency(amount: number, currency: "USD" | "GBP"): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatCurrencyExact(amount: number, currency: "USD" | "GBP"): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}
