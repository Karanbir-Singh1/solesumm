import type { Region } from "@/lib/site";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  region: Region;
  badge: string;
  readTime: string;
  relatedToolHref: string;
  relatedToolLabel: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "us-1099-quarterly-taxes",
    title: "US 1099 Quarterly Taxes: Deadlines, Safe Harbor & How Much to Save",
    description:
      "A practical guide for US freelancers and 1099 contractors on IRS quarterly estimated taxes, Form 1040-ES deadlines, and avoiding underpayment penalties.",
    region: "us",
    badge: "US Tax Guide",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Open US 1099 Tax Calculator",
    sections: [
      {
        heading: "Who Has to Pay Quarterly Estimated Taxes?",
        paragraphs: [
          "Unlike W-2 employees who have federal and state taxes withheld automatically from every paycheck, 1099 contractors and sole proprietors operate on a pay-as-you-go system. If you expect to owe at least $1,000 in federal tax when you file your annual return, the IRS generally expects quarterly payments.",
        ],
        bullets: [
          "Q1 (Jan–Mar income): Due April 15",
          "Q2 (Apr–May income): Due June 15",
          "Q3 (Jun–Aug income): Due September 15",
          "Q4 (Sep–Dec income): Due January 15 of the following year",
        ],
      },
      {
        heading: "How Much Should You Set Aside From Every Invoice?",
        paragraphs: [
          "A reliable rule of thumb is to transfer 25% to 30% of your net profit into a separate high-yield tax savings account every time a client pays you. If you live in a high-tax state such as California, New York, or New Jersey, bump that reserve to 32%–35%.",
          "Remember that your 15.3% self-employment tax is separate from federal income tax—which is why first-year freelancers are often surprised by their first April tax bill.",
        ],
      },
      {
        heading: "Use the IRS Safe Harbor Rule to Avoid Penalties",
        paragraphs: [
          "Even if your freelance income jumps sharply mid-year, you can usually avoid IRS underpayment penalties by paying at least 100% of your prior year's total tax liability across four equal installments (110% if your prior-year AGI was over $150,000).",
        ],
      },
    ],
  },
  {
    slug: "uk-sole-trader-vs-limited-company",
    title: "UK Sole Trader vs. Limited Company: Which Keeps More Money?",
    description:
      "Compare UK sole trader Income Tax and Class 4 NI against Limited Company Corporation Tax, director salary, dividends, and accountancy fees.",
    region: "uk",
    badge: "UK Tax Guide",
    readTime: "7 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Open UK Self-Assessment Calculator",
    sections: [
      {
        heading: "Why Most UK Freelancers Start as a Sole Trader",
        paragraphs: [
          "Registering as a sole trader with HMRC is free, fast, and requires only one annual Self-Assessment return. You keep all post-tax profits, and your personal and business finances have far less statutory paperwork than a limited company.",
        ],
        bullets: [
          "Simple annual Self-Assessment filing (due 31 January)",
          "No Companies House public accounts or confirmation statements",
          "Lower accountancy fees (often £0–£400/year with software)",
        ],
      },
      {
        heading: "When Does a Limited Company Start Making Sense?",
        paragraphs: [
          "With Corporation Tax ranging from 19% to 25% and higher dividend tax rates, the old rule of incorporating at £30,000 profit no longer holds for everyone. Many UK accountants now point to £50,000–£60,000+ in annual profit as the zone where a limited company becomes worth reviewing—especially if you want to retain profits inside the company or make tax-efficient employer pension contributions.",
          "Limited liability protection and client requirements (some enterprise UK agencies only contract with Ltd companies) can also justify incorporating earlier.",
        ],
      },
    ],
  },
  {
    slug: "freelance-tax-deductions-us-uk",
    title: "Complete List of Freelance Tax Deductions (US Schedule C & UK Allowable Expenses)",
    description:
      "Stop overpaying taxes: a clear checklist of legitimate business deductions for US 1099 contractors and UK sole traders.",
    region: "both",
    badge: "US & UK Checklist",
    readTime: "6 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Open Freelance Rate Calculator",
    sections: [
      {
        heading: "The Core Rule: Ordinary & Necessary (US) / Wholly & Exclusively (UK)",
        paragraphs: [
          "Both the IRS and HMRC allow you to deduct legitimate business costs before calculating taxable profit. Keeping a dedicated business bank account and snapping digital receipts as you go makes claiming every deduction effortless.",
        ],
      },
      {
        heading: "High-Value Deductions Freelancers Commonly Miss",
        paragraphs: [
          "Review this checklist before closing your books each quarter:",
        ],
        bullets: [
          "Home office space (US simplified $5/sq ft or actual %; UK HMRC flat rate or room-proportion method)",
          "Software & SaaS subscriptions (Figma, Adobe, GitHub, accounting, cloud hosting, AI tools)",
          "Hardware & equipment (laptops, monitors, desks, microphones used for business)",
          "Professional fees (accountants, legal contract reviews, business insurance)",
          "Business portion of broadband/internet and mobile phone bills",
          "Marketing, domain names, website hosting, and portfolio tools",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-freelance-rates",
    title: "How to Calculate Your Freelance Hourly & Day Rate Without Undercharging",
    description:
      "A step-by-step pricing playbook for US and UK freelancers: factor in unbilled admin time, holidays, overhead, and taxes.",
    region: "both",
    badge: "Pricing Playbook",
    readTime: "5 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Calculate Your Rate Now",
    sections: [
      {
        heading: "The 2,080-Hour Trap",
        paragraphs: [
          "If you earned $80,000 (or £50,000) in a full-time job, dividing by 2,080 hours gives $38/hr (or £24/hr). Charging that as a freelancer will leave you earning far less than an employee once you pay for software, unpaid leave, self-employment taxes, and non-billable sales hours.",
        ],
      },
      {
        heading: "Build Your Floor Rate, Then Price on Value",
        paragraphs: [
          "Start by calculating your true minimum hourly floor using realistic billable hours (typically 25–30 hours/week across 46–48 working weeks). Once you know your floor, treat it as your walk-away minimum—never your ceiling.",
          "Whenever possible, convert your hourly floor into a clear day rate or fixed project quote so clients pay for outcomes rather than watching the clock.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
