export interface UsStateTaxProfile {
  slug: string;
  name: string;
  abbr: string;
  estStateRate: number;
  hasIncomeTax: boolean;
  headlineNote: string;
  stateRulesSummary: string;
  localNote: string;
}

export const US_STATE_TAX_PROFILES: UsStateTaxProfile[] = [
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    estStateRate: 8,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (1%–13.3%) + $800 annual LLC franchise tax",
    stateRulesSummary:
      "California freelancers pay federal self-employment tax (15.3%) plus progressive California Franchise Tax Board (FTB) income tax. Note that California does not conform to the federal 20% QBI deduction on state returns, and single-member LLCs owe an $800 annual minimum franchise tax.",
    localNote:
      "Because California state rates climb quickly above $68,000, many CA 1099 contractors set aside 32%–36% of net profit for combined federal and state quarterly payments.",
  },
  {
    slug: "texas",
    name: "Texas",
    abbr: "TX",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax — federal taxes only",
    stateRulesSummary:
      "Texas has no state personal income tax, which makes it one of the most tax-friendly states for 1099 contractors and solo LLCs. Most small freelancers with revenue under the Texas Franchise Tax no-tax-due threshold owe zero state income or franchise tax.",
    localNote:
      "Texas freelancers still owe federal 15.3% self-employment tax and federal income tax—setting aside 25%–28% of net profit covers most solo contractors comfortably.",
  },
  {
    slug: "new-york",
    name: "New York",
    abbr: "NY",
    estStateRate: 6.5,
    hasIncomeTax: true,
    headlineNote: "State income tax (4%–10.9%) + NYC residents owe extra city tax (3.07%–3.876%)",
    stateRulesSummary:
      "New York freelancers owe federal self-employment tax, federal income tax, and New York State income tax. If you live in New York City, you also pay NYC local income tax plus potentially the Unincorporated Business Tax (UBT) if your net business income exceeds the NYC exemption threshold.",
    localNote:
      "If you live inside NYC, bump the state tax slider in the calculator to 9.5%–10% to account for combined NY State + NYC local tax.",
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax for 1099 contractors & sole proprietors",
    stateRulesSummary:
      "Florida levies no state personal income tax on sole proprietors, 1099 independent contractors, or single-member LLCs. Your quarterly estimated tax filings go solely to the IRS via Form 1040-ES.",
    localNote:
      "With 0% state income tax, Florida freelancers typically reserve 24%–28% of net Schedule C profit for federal self-employment and income taxes.",
  },
  {
    slug: "illinois",
    name: "Illinois",
    abbr: "IL",
    estStateRate: 4.95,
    hasIncomeTax: true,
    headlineNote: "Flat 4.95% Illinois state income tax rate",
    stateRulesSummary:
      "Illinois charges a straightforward flat 4.95% state income tax on net income, making quarterly state tax planning predictable alongside federal 15.3% self-employment and federal income taxes.",
    localNote:
      "Illinois freelancers generally make quarterly estimated payments to both the IRS and the Illinois Department of Revenue (Form IL-1040-ES) if expecting to owe over $1,000 in state tax.",
  },
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax (watch for WA B&O gross receipts tax)",
    stateRulesSummary:
      "Washington has no state personal income tax for 1099 freelancers. However, Washington businesses—including sole proprietors—must register for and file the Business & Occupation (B&O) tax on gross receipts if they exceed the small business credit threshold.",
    localNote:
      "Set aside 25%–28% for federal IRS quarterly taxes, and check whether your gross revenue exceeds Washington's Small Business B&O Tax Credit.",
  },
];

export interface UkIncomeProfile {
  slug: string;
  profit: number;
  label: string;
  bracketNote: string;
  planningTip: string;
}

export const UK_INCOME_PROFILES: UkIncomeProfile[] = [
  {
    slug: "30000",
    profit: 30000,
    label: "£30,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI)",
    planningTip:
      "At £30,000 net profit, all of your taxable income sits comfortably inside the 20% Basic Rate band. Staying a Sole Trader is almost always more cost-effective than running a Limited Company at this level.",
  },
  {
    slug: "50000",
    profit: 50000,
    label: "£50,000",
    bracketNote: "Right below the £50,270 Higher Rate (40%) threshold",
    planningTip:
      "£50,000 is the sweet spot of the UK Basic Rate band—just £270 shy of the 40% Higher Rate cliff. Make sure you claim all allowable expenses (home office, software, mileage) to stay under £50,270.",
  },
  {
    slug: "65000",
    profit: 65000,
    label: "£65,000",
    bracketNote: "Higher Rate (40% Income Tax + 2% Class 4 NI above £50,270)",
    planningTip:
      "At £65,000 profit, £14,730 is taxed at 40% Income Tax plus 2% Class 4 NI. Contributing to a personal pension (SIPP) or comparing a Limited Company structure can produce meaningful tax savings here.",
  },
  {
    slug: "75000",
    profit: 75000,
    label: "£75,000",
    bracketNote: "Higher Rate (40% Income Tax on profit above £50,270)",
    planningTip:
      "At £75,000 profit, your Payments on Account in January and July become significant. Keep a separate tax pot funded monthly and review whether pension contributions or incorporation fit your goals.",
  },
  {
    slug: "100000",
    profit: 100000,
    label: "£100,000",
    bracketNote: "At the edge of the £100,000 Personal Allowance taper (60% effective trap)",
    planningTip:
      "Every £2 of adjusted net profit above £100,000 reduces your £12,570 Personal Allowance by £1—creating an effective 60% marginal Income Tax rate between £100,000 and £125,140. Pension contributions can bring adjusted net income back to £100,000.",
  },
];

export function getUsStateProfile(slug: string): UsStateTaxProfile | undefined {
  return US_STATE_TAX_PROFILES.find((s) => s.slug === slug);
}

export function getUkIncomeProfile(slug: string): UkIncomeProfile | undefined {
  return UK_INCOME_PROFILES.find((p) => p.slug === slug);
}
