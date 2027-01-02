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

/**
 * estStateRate is an approximate effective state income tax rate for a typical
 * $60k–$120k net-profit freelancer. It pre-fills the calculator's flat-rate state
 * model for states without a dedicated bracket model (CA, NY, IL, TX, FL, WA).
 * Rates reflect enacted 2025/2026 schedules; users can adjust the slider.
 */
const US_STATE_TAX_PROFILES_RAW: UsStateTaxProfile[] = [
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
      "If you live inside New York City, check the 'Include NYC Local Resident Income Tax' box in the calculator above to add estimated NYC local resident tax (~3.65%) on top of NY State brackets.",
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
  {
    slug: "alabama",
    name: "Alabama",
    abbr: "AL",
    estStateRate: 4.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (2%–5%) with the top 5% rate starting at just $3,000",
    stateRulesSummary:
      "Alabama taxes 1099 net profit at 2%–5%, and almost all freelance income lands in the 5% bracket. Alabama is one of the few states that lets you deduct federal income tax paid on your state return, which lowers your effective state rate.",
    localNote:
      "Several Alabama cities (including Birmingham and Bessemer) levy a local occupational tax of around 1% on earnings—check your city before setting your quarterly reserve of roughly 27%–31%.",
  },
  {
    slug: "alaska",
    name: "Alaska",
    abbr: "AK",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax and no statewide sales tax",
    stateRulesSummary:
      "Alaska has no state personal income tax, so 1099 contractors and sole proprietors only owe federal self-employment tax and federal income tax. Alaska also has no statewide sales tax, although many boroughs and cities charge local sales tax.",
    localNote:
      "With no state income tax, Alaska freelancers can usually cover their IRS quarterly payments by setting aside 24%–28% of net profit.",
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    estStateRate: 2.5,
    hasIncomeTax: true,
    headlineNote: "Flat 2.5% Arizona state income tax — one of the lowest flat rates in the US",
    stateRulesSummary:
      "Arizona applies a single flat 2.5% income tax to taxable income, including Schedule C profit from freelancing and 1099 contracting. Federal self-employment tax (15.3%) and federal income tax still make up the bulk of your bill.",
    localNote:
      "Arizona freelancers typically reserve 26%–30% of net profit and make estimated payments to the Arizona Department of Revenue (Form 140ES) alongside IRS Form 1040-ES.",
  },
  {
    slug: "arkansas",
    name: "Arkansas",
    abbr: "AR",
    estStateRate: 3.9,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with a 3.9% top rate",
    stateRulesSummary:
      "Arkansas has cut its top individual income tax rate to 3.9%, which applies to most full-time freelance incomes. Self-employed Arkansans pay this on Schedule C net profit on top of federal self-employment and income taxes.",
    localNote:
      "Most Arkansas 1099 contractors set aside 27%–30% of net profit and make state estimated payments using Form AR1000ES.",
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    estStateRate: 4.4,
    hasIncomeTax: true,
    headlineNote: "Flat 4.4% Colorado state income tax (plus Denver/Aurora occupational privilege taxes)",
    stateRulesSummary:
      "Colorado taxes federal taxable income at a flat 4.4% rate, and because it starts from federal taxable income, the federal QBI deduction effectively flows through (with an add-back for higher earners).",
    localNote:
      "Denver, Aurora, Glendale, Greenwood Village and Sheridan charge small monthly Occupational Privilege Taxes. Plan on 28%–31% of net profit for combined federal and Colorado quarterly payments.",
  },
  {
    slug: "connecticut",
    name: "Connecticut",
    abbr: "CT",
    estStateRate: 5.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (2%–6.99%)",
    stateRulesSummary:
      "Connecticut taxes 1099 income on a progressive schedule from 2% to 6.99%, with most freelancers earning $50k–$150k facing marginal rates of 5.5%–6%. Connecticut does not allow the federal QBI deduction on the state return.",
    localNote:
      "Connecticut freelancers commonly set aside 30%–33% of net profit and pay quarterly state estimates with Form CT-1040ES.",
  },
  {
    slug: "delaware",
    name: "Delaware",
    abbr: "DE",
    estStateRate: 5.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (up to 6.6%) + gross receipts tax, no sales tax",
    stateRulesSummary:
      "Delaware taxes income above $60,000 at the top 6.6% rate, so many full-time freelancers pay an effective state rate of around 5%–5.5%. Delaware has no sales tax but requires a business license and charges a gross receipts tax above a monthly exclusion.",
    localNote:
      "Wilmington residents also owe a 1.25% city earned income tax. Most Delaware 1099 contractors reserve 29%–33% of net profit.",
  },
  {
    slug: "district-of-columbia",
    name: "Washington DC",
    abbr: "DC",
    estStateRate: 7,
    hasIncomeTax: true,
    headlineNote: "Progressive DC income tax (4%–10.75%) + 8.25% Unincorporated Business Franchise Tax",
    stateRulesSummary:
      "DC taxes individual income from 4% to 10.75%, with incomes of $60,000–$250,000 taxed at 8.5% at the margin. Unusually, self-employed DC residents with gross business income over $12,000 may also owe the 8.25% Unincorporated Business (UB) Franchise Tax, partially offset by a credit on the individual return.",
    localNote:
      "Because of the UB Franchise Tax, DC freelancers often need to set aside 33%–38% of net profit. Confirm your UB filing obligation (Form D-30) with a tax professional.",
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    estStateRate: 5.1,
    hasIncomeTax: true,
    headlineNote: "Flat state income tax (5.19% for 2025, stepping down toward 4.99%)",
    stateRulesSummary:
      "Georgia moved to a single flat income tax rate, set at 5.19% for 2025 with scheduled annual reductions toward 4.99%. Freelancers pay this on net Schedule C profit after Georgia's personal exemption.",
    localNote:
      "Georgia 1099 contractors generally reserve 29%–32% of net profit and make state estimated payments with Form 500-ES.",
  },
  {
    slug: "hawaii",
    name: "Hawaii",
    abbr: "HI",
    estStateRate: 7.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (1.4%–11%) + 4%–4.712% General Excise Tax on gross receipts",
    stateRulesSummary:
      "Hawaii has one of the steepest state income tax schedules, with rates up to 11%. Self-employed Hawaii residents must also register for and pay the General Excise Tax (GET) on gross business receipts—even for services—which many freelancers pass on to clients.",
    localNote:
      "Between income tax and GET, Hawaii freelancers frequently set aside 34%–38% of net profit.",
  },
  {
    slug: "idaho",
    name: "Idaho",
    abbr: "ID",
    estStateRate: 5.3,
    hasIncomeTax: true,
    headlineNote: "Flat 5.3% Idaho state income tax",
    stateRulesSummary:
      "Idaho taxes income above a small exempt amount at a flat 5.3% rate. Idaho conforms to federal taxable income closely, making state estimates simple once you know your federal Schedule C profit.",
    localNote:
      "Idaho freelancers typically set aside 29%–32% of net profit for combined IRS and Idaho State Tax Commission quarterly payments.",
  },
  {
    slug: "indiana",
    name: "Indiana",
    abbr: "IN",
    estStateRate: 4.5,
    hasIncomeTax: true,
    headlineNote: "Flat ~3% state income tax + county income tax (roughly 0.5%–3%)",
    stateRulesSummary:
      "Indiana's flat state income tax rate is about 3% and continues to step down. Every Indiana county also levies its own local income tax, so the estimated rate here combines state tax with a typical county rate.",
    localNote:
      "Look up your county's local income tax rate and adjust the slider. Most Indiana 1099 contractors reserve 28%–31% of net profit.",
  },
  {
    slug: "iowa",
    name: "Iowa",
    abbr: "IA",
    estStateRate: 3.8,
    hasIncomeTax: true,
    headlineNote: "Flat 3.8% Iowa state income tax",
    stateRulesSummary:
      "Iowa completed its move to a single flat 3.8% income tax rate in 2025. Freelancers pay the flat rate on Iowa taxable income, which starts from federal taxable income.",
    localNote:
      "Some Iowa school districts add a small school district surtax. Plan on 27%–30% of net profit for combined quarterly taxes.",
  },
  {
    slug: "kansas",
    name: "Kansas",
    abbr: "KS",
    estStateRate: 5.4,
    hasIncomeTax: true,
    headlineNote: "Two-bracket state income tax (5.2% and 5.58%)",
    stateRulesSummary:
      "Kansas taxes income at 5.2% up to $23,000 (single) and 5.58% above that, so most full-time freelance profit is taxed at 5.58% at the margin.",
    localNote:
      "Kansas 1099 contractors usually set aside 29%–32% of net profit and make state estimates using Form K-40ES.",
  },
  {
    slug: "kentucky",
    name: "Kentucky",
    abbr: "KY",
    estStateRate: 3.5,
    hasIncomeTax: true,
    headlineNote: "Flat state income tax (3.5% for 2026) + local occupational license taxes",
    stateRulesSummary:
      "Kentucky has a flat individual income tax that fell to 3.5% for 2026. Many Kentucky cities and counties also charge occupational license taxes of 1%–2.5% on self-employment net profit.",
    localNote:
      "If you live in Louisville, Lexington or another city with an occupational tax, raise the slider to include it. A 28%–31% reserve covers most Kentucky freelancers.",
  },
  {
    slug: "louisiana",
    name: "Louisiana",
    abbr: "LA",
    estStateRate: 3,
    hasIncomeTax: true,
    headlineNote: "Flat 3% Louisiana state income tax (from 2025)",
    stateRulesSummary:
      "Louisiana replaced its graduated income tax with a flat 3% rate and a larger standard deduction starting in 2025, lowering state tax for most self-employed residents.",
    localNote:
      "Louisiana freelancers typically reserve 27%–30% of net profit for combined federal and state quarterly payments.",
  },
  {
    slug: "maine",
    name: "Maine",
    abbr: "ME",
    estStateRate: 6.75,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (5.8%–7.15%)",
    stateRulesSummary:
      "Maine taxes income at 5.8%, 6.75% and 7.15%, and most self-employed residents with $30k–$100k of profit fall into the 6.75% bracket at the margin. Maine does not adopt the federal QBI deduction.",
    localNote:
      "Maine 1099 contractors often set aside 31%–34% of net profit for combined quarterly estimates.",
  },
  {
    slug: "maryland",
    name: "Maryland",
    abbr: "MD",
    estStateRate: 7.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (2%–6.5%) + county income tax (2.25%–3.3%)",
    stateRulesSummary:
      "Maryland combines a progressive state income tax (with new 6.25% and 6.5% brackets for high earners from 2025) and a mandatory county or Baltimore City local income tax. The estimated rate here includes a typical county rate.",
    localNote:
      "Because every Maryland resident pays county tax, freelancers usually need to reserve 32%–35% of net profit.",
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    abbr: "MA",
    estStateRate: 5,
    hasIncomeTax: true,
    headlineNote: "Flat 5% income tax + 4% millionaire's surtax above ~$1.08M",
    stateRulesSummary:
      "Massachusetts taxes most income at a flat 5%, with an additional 4% surtax on income above roughly $1.08 million. Massachusetts does not allow the federal QBI deduction.",
    localNote:
      "Most Massachusetts freelancers reserve 30%–33% of net profit and make state estimates with Form 1-ES.",
  },
  {
    slug: "michigan",
    name: "Michigan",
    abbr: "MI",
    estStateRate: 4.25,
    hasIncomeTax: true,
    headlineNote: "Flat 4.25% state income tax + city income tax in Detroit and 20+ cities",
    stateRulesSummary:
      "Michigan applies a flat 4.25% income tax. Detroit (2.4% for residents) and more than 20 other Michigan cities levy their own income tax on residents' net business profit.",
    localNote:
      "If you live in a Michigan city with an income tax, add it to the slider. A reserve of 28%–31% covers most Michigan 1099 contractors.",
  },
  {
    slug: "minnesota",
    name: "Minnesota",
    abbr: "MN",
    estStateRate: 6.8,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (5.35%–9.85%)",
    stateRulesSummary:
      "Minnesota taxes income from 5.35% to 9.85%, with most full-time freelancers paying 6.8% at the margin. Minnesota does not conform to the federal QBI deduction.",
    localNote:
      "Minnesota freelancers typically set aside 32%–35% of net profit for combined quarterly taxes.",
  },
  {
    slug: "mississippi",
    name: "Mississippi",
    abbr: "MS",
    estStateRate: 4,
    hasIncomeTax: true,
    headlineNote: "Flat state income tax on income over $10,000 (4% for 2026, phasing down)",
    stateRulesSummary:
      "Mississippi exempts the first $10,000 of taxable income and taxes the rest at a flat rate that falls to 4% for 2026, with further cuts scheduled in later years.",
    localNote:
      "Mississippi 1099 contractors generally reserve 27%–30% of net profit.",
  },
  {
    slug: "missouri",
    name: "Missouri",
    abbr: "MO",
    estStateRate: 4.7,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (top rate 4.7%) + 1% earnings tax in Kansas City & St. Louis",
    stateRulesSummary:
      "Missouri's top income tax rate of 4.7% applies to most freelance income. Kansas City and St. Louis residents also owe a 1% earnings tax on net self-employment profit.",
    localNote:
      "Missouri freelancers usually set aside 28%–31% of net profit (add 1% if you live in Kansas City or St. Louis).",
  },
  {
    slug: "montana",
    name: "Montana",
    abbr: "MT",
    estStateRate: 5.9,
    hasIncomeTax: true,
    headlineNote: "Two-bracket state income tax (4.7% and 5.9%), no sales tax",
    stateRulesSummary:
      "Montana uses two income tax brackets, 4.7% and 5.9%, with the higher rate reached at a relatively modest income level. Montana has no general sales tax.",
    localNote:
      "Montana 1099 contractors typically reserve 29%–32% of net profit for quarterly taxes.",
  },
  {
    slug: "nebraska",
    name: "Nebraska",
    abbr: "NE",
    estStateRate: 4.55,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with a top rate cut to 4.55% for 2026",
    stateRulesSummary:
      "Nebraska is phasing its top income tax rate down to 3.99% by 2027; for 2026 the top rate is 4.55%. Most full-time freelance profit is taxed at the top rate.",
    localNote:
      "Nebraska freelancers generally set aside 28%–31% of net profit.",
  },
  {
    slug: "nevada",
    name: "Nevada",
    abbr: "NV",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax — federal taxes only",
    stateRulesSummary:
      "Nevada has no personal income tax, so sole proprietors and 1099 contractors pay only federal self-employment and income taxes. Nevada's Commerce Tax only applies to businesses with over $4 million in gross revenue, and a state business license is required.",
    localNote:
      "Nevada freelancers typically reserve 24%–28% of net profit for IRS quarterly payments.",
  },
  {
    slug: "new-hampshire",
    name: "New Hampshire",
    abbr: "NH",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% tax on wages and self-employment income (Interest & Dividends Tax repealed in 2025)",
    stateRulesSummary:
      "New Hampshire does not tax earned income, and its Interest & Dividends Tax was fully repealed from 2025. However, sole proprietors with gross business receipts above the filing threshold may owe the Business Profits Tax and Business Enterprise Tax.",
    localNote:
      "Most small New Hampshire freelancers only owe federal taxes—set aside 24%–28% of net profit, and check the BPT/BET filing thresholds as your revenue grows.",
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    abbr: "NJ",
    estStateRate: 5.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (1.4%–10.75%)",
    stateRulesSummary:
      "New Jersey taxes income from 1.4% to 10.75%; single freelancers earning $75,000–$500,000 face a 6.37% marginal rate. New Jersey does not allow the federal QBI deduction on the state return.",
    localNote:
      "Most New Jersey 1099 contractors set aside 30%–34% of net profit and make state estimated payments with Form NJ-1040-ES.",
  },
  {
    slug: "new-mexico",
    name: "New Mexico",
    abbr: "NM",
    estStateRate: 4.9,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (1.5%–5.9%) + Gross Receipts Tax on services",
    stateRulesSummary:
      "New Mexico restructured its income tax brackets from 2025 to range from 1.5% to 5.9%. New Mexico also applies its Gross Receipts Tax (around 5%–8% depending on location) to most services, which freelancers typically collect from clients.",
    localNote:
      "Register for Gross Receipts Tax if you sell services in New Mexico. Reserve 28%–32% of net profit for income taxes.",
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    estStateRate: 3.99,
    hasIncomeTax: true,
    headlineNote: "Flat state income tax (3.99% for 2026)",
    stateRulesSummary:
      "North Carolina's flat income tax rate drops to 3.99% for 2026, with further reductions possible. North Carolina does not allow the federal QBI deduction on the state return.",
    localNote:
      "North Carolina 1099 contractors typically reserve 28%–30% of net profit and pay state estimates with Form NC-40.",
  },
  {
    slug: "north-dakota",
    name: "North Dakota",
    abbr: "ND",
    estStateRate: 1.95,
    hasIncomeTax: true,
    headlineNote: "Low state income tax (0% up to ~$48k, then 1.95%–2.5%)",
    stateRulesSummary:
      "North Dakota exempts roughly the first $48,000 of taxable income for single filers and taxes income above that at 1.95%, rising to 2.5% only for high earners—one of the lowest state income taxes in the US.",
    localNote:
      "North Dakota freelancers can usually cover combined taxes with a 25%–29% reserve.",
  },
  {
    slug: "ohio",
    name: "Ohio",
    abbr: "OH",
    estStateRate: 2.75,
    hasIncomeTax: true,
    headlineNote: "State income tax of 2.75% above ~$26,000 + municipal income tax (typically 1.5%–2.5%)",
    stateRulesSummary:
      "Ohio taxes income above roughly $26,000 at 2.75%, and allows a deduction for the first $250,000 of business income. Most Ohio cities and villages also tax residents' net self-employment profit at 1.5%–2.5%.",
    localNote:
      "Add your municipal tax rate (e.g. Columbus 2.5%, Cleveland 2.5%) to the slider. Most Ohio freelancers reserve 27%–31% of net profit.",
  },
  {
    slug: "oklahoma",
    name: "Oklahoma",
    abbr: "OK",
    estStateRate: 4.5,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with a top rate of about 4.5%",
    stateRulesSummary:
      "Oklahoma's top income tax rate (about 4.5% after recent cuts) applies at a low income level, so it covers nearly all full-time freelance profit.",
    localNote:
      "Oklahoma 1099 contractors usually set aside 28%–31% of net profit.",
  },
  {
    slug: "oregon",
    name: "Oregon",
    abbr: "OR",
    estStateRate: 8.75,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (4.75%–9.9%), no sales tax",
    stateRulesSummary:
      "Oregon taxes income at up to 9.9%, and the 8.75% bracket starts at a low income level—so most freelancers pay 8.75% at the margin. Oregon has no sales tax but allows a deduction for part of your federal income tax.",
    localNote:
      "Portland-area residents may also owe Metro Supportive Housing Services tax and Multnomah County Preschool for All tax at higher incomes. Reserve 33%–36% of net profit.",
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbr: "PA",
    estStateRate: 3.07,
    hasIncomeTax: true,
    headlineNote: "Flat 3.07% state income tax + local earned income tax (Philadelphia ~3.74%)",
    stateRulesSummary:
      "Pennsylvania applies a flat 3.07% tax to net business profit but does not allow the standard deduction or QBI deduction. Most municipalities add a local Earned Income Tax of around 1%–2%, and Philadelphia residents pay roughly 3.74% plus the Business Income & Receipts Tax.",
    localNote:
      "Add your local EIT to the slider (Philadelphia freelancers often add 4%+). Outside Philadelphia, a 28%–31% reserve is typical.",
  },
  {
    slug: "rhode-island",
    name: "Rhode Island",
    abbr: "RI",
    estStateRate: 4.75,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (3.75%–5.99%)",
    stateRulesSummary:
      "Rhode Island taxes income at 3.75%, 4.75% and 5.99%, with most full-time freelancers in the 4.75% bracket at the margin.",
    localNote:
      "Rhode Island 1099 contractors typically reserve 29%–32% of net profit.",
  },
  {
    slug: "south-carolina",
    name: "South Carolina",
    abbr: "SC",
    estStateRate: 6,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with a top rate of about 6%",
    stateRulesSummary:
      "South Carolina's top income tax rate (being phased down from 7% toward 6% and below) applies to income above roughly $17,000, so most freelance profit is taxed at the top rate.",
    localNote:
      "South Carolina freelancers typically reserve 30%–33% of net profit.",
  },
  {
    slug: "south-dakota",
    name: "South Dakota",
    abbr: "SD",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax — federal taxes only",
    stateRulesSummary:
      "South Dakota has no personal income tax and no corporate income tax, so self-employed residents only pay federal self-employment and income taxes.",
    localNote:
      "South Dakota freelancers can usually cover IRS quarterly payments by reserving 24%–28% of net profit.",
  },
  {
    slug: "tennessee",
    name: "Tennessee",
    abbr: "TN",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax (watch for the business tax on gross receipts)",
    stateRulesSummary:
      "Tennessee has no tax on wages or self-employment income. Sole proprietors with gross receipts above $100,000 in a city or county may need to file Tennessee's Business Tax, and LLCs owe franchise and excise taxes.",
    localNote:
      "Set aside 24%–28% of net profit for federal taxes and check whether your revenue triggers the Business Tax.",
  },
  {
    slug: "utah",
    name: "Utah",
    abbr: "UT",
    estStateRate: 4.5,
    hasIncomeTax: true,
    headlineNote: "Flat 4.5% Utah state income tax",
    stateRulesSummary:
      "Utah applies a single flat income tax rate (4.5% after the 2025 cut) to all taxable income, with a taxpayer credit that phases out at higher incomes.",
    localNote:
      "Utah 1099 contractors usually reserve 28%–31% of net profit.",
  },
  {
    slug: "vermont",
    name: "Vermont",
    abbr: "VT",
    estStateRate: 6.6,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (3.35%–8.75%)",
    stateRulesSummary:
      "Vermont taxes income at 3.35% to 8.75%, with most freelancers earning $50k–$200k in the 6.6% bracket at the margin.",
    localNote:
      "Vermont freelancers typically set aside 31%–34% of net profit.",
  },
  {
    slug: "virginia",
    name: "Virginia",
    abbr: "VA",
    estStateRate: 5.75,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with the top 5.75% rate starting at $17,000",
    stateRulesSummary:
      "Virginia's top income tax rate of 5.75% kicks in at just $17,000 of taxable income, so virtually all full-time freelance profit is taxed at 5.75%. Many Virginia localities also charge a Business, Professional and Occupational License (BPOL) tax on gross receipts.",
    localNote:
      "Check your city or county BPOL requirements. Virginia 1099 contractors usually reserve 30%–33% of net profit.",
  },
  {
    slug: "west-virginia",
    name: "West Virginia",
    abbr: "WV",
    estStateRate: 4.8,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax with a top rate of about 4.8%",
    stateRulesSummary:
      "West Virginia has made several rounds of income tax cuts, bringing its top rate down to roughly 4.8%. Most full-time freelancers pay close to the top rate at the margin.",
    localNote:
      "West Virginia 1099 contractors typically reserve 28%–31% of net profit.",
  },
  {
    slug: "wisconsin",
    name: "Wisconsin",
    abbr: "WI",
    estStateRate: 5.3,
    hasIncomeTax: true,
    headlineNote: "Progressive state income tax (3.5%–7.65%)",
    stateRulesSummary:
      "Wisconsin taxes income at 3.5%, 4.4%, 5.3% and 7.65%. Most freelancers earning $30k–$330k are in the 5.3% bracket at the margin.",
    localNote:
      "Wisconsin freelancers typically set aside 29%–32% of net profit.",
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    abbr: "WY",
    estStateRate: 0,
    hasIncomeTax: false,
    headlineNote: "0% state personal income tax — federal taxes only",
    stateRulesSummary:
      "Wyoming has no personal or corporate income tax, making it one of the most tax-friendly states for self-employed people and single-member LLCs.",
    localNote:
      "Wyoming freelancers can usually cover their IRS quarterly payments by reserving 24%–28% of net profit.",
  },
];

export const US_STATE_TAX_PROFILES: UsStateTaxProfile[] = [...US_STATE_TAX_PROFILES_RAW].sort((a, b) =>
  a.name.localeCompare(b.name),
);

export interface UkIncomeProfile {
  slug: string;
  profit: number;
  label: string;
  bracketNote: string;
  planningTip: string;
}

export const UK_INCOME_PROFILES: UkIncomeProfile[] = [
  {
    slug: "20000",
    profit: 20000,
    label: "£20,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI on profit over £12,570)",
    planningTip:
      "At £20,000 net profit, only £7,430 is taxable above the £12,570 Personal Allowance. Your total HMRC bill still exceeds £1,000, so budget for Payments on Account in January and July if this is your first full year.",
  },
  {
    slug: "25000",
    profit: 25000,
    label: "£25,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI)",
    planningTip:
      "At £25,000 profit, your combined marginal tax rate is 26% on earnings over £12,570. Claiming all allowable expenses—such as HMRC simplified home-office expenses or 45p/mile business mileage—directly saves 26p in tax per £1 claimed.",
  },
  {
    slug: "30000",
    profit: 30000,
    label: "£30,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI)",
    planningTip:
      "At £30,000 net profit, all of your taxable income sits comfortably inside the 20% Basic Rate band. Staying a Sole Trader is almost always more cost-effective than running a Limited Company at this level, though note that Making Tax Digital (MTD) for Income Tax expands to £30,000+ gross income from April 2027.",
  },
  {
    slug: "35000",
    profit: 35000,
    label: "£35,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI)",
    planningTip:
      "At £35,000 profit, you remain well below the £50,270 Higher Rate threshold. Setting aside roughly 18%–20% of net profit each month into a dedicated savings account comfortably covers your annual Self-Assessment bill.",
  },
  {
    slug: "40000",
    profit: 40000,
    label: "£40,000",
    bracketNote: "Basic Rate (20% Income Tax + 6% Class 4 NI)",
    planningTip:
      "At £40,000 profit, every pound above £12,570 is taxed at 26% combined (20% Income Tax + 6% Class 4 NI). Sole Trader status still beats a Limited Company for most freelancers here once accountancy fees are factored in.",
  },
  {
    slug: "45000",
    profit: 45000,
    label: "£45,000",
    bracketNote: "Upper Basic Rate (approaching the £50,270 Higher Rate threshold)",
    planningTip:
      "At £45,000 net profit, you have £5,270 of Basic Rate headroom left before hitting 40% Income Tax. Keep an eye on gross turnover too—if your gross income crosses £50,000, Making Tax Digital (MTD) quarterly updates apply.",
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
    slug: "55000",
    profit: 55000,
    label: "£55,000",
    bracketNote: "Higher Rate (40% Income Tax + 2% Class 4 NI on profit over £50,270)",
    planningTip:
      "At £55,000 profit, £4,730 falls into the 40% Higher Rate band. Contributing £3,784 net (£4,730 gross with basic-rate relief) to a personal pension (SIPP) brings your taxable income back down to £50,270 and captures 40% tax relief.",
  },
  {
    slug: "60000",
    profit: 60000,
    label: "£60,000",
    bracketNote: "Higher Rate (40% Income Tax + 2% Class 4 NI above £50,270)",
    planningTip:
      "At £60,000 profit, £9,730 is taxed at 40% Income Tax plus 2% Class 4 NI. This is the typical inflection point where freelancers compare SIPP pension contributions against switching to a Limited Company.",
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
    slug: "70000",
    profit: 70000,
    label: "£70,000",
    bracketNote: "Higher Rate (40% Income Tax + 2% Class 4 NI above £50,270)",
    planningTip:
      "At £70,000 net profit, nearly £20,000 sits in the 40% Higher Rate band. Setting aside 28%–30% of net profit each month helps smooth out your January and July Payments on Account.",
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
    slug: "80000",
    profit: 80000,
    label: "£80,000",
    bracketNote: "Higher Rate (40% Income Tax + 2% Class 4 NI above £50,270)",
    planningTip:
      "At £80,000 net profit, your gross turnover may be approaching the £90,000 UK VAT registration threshold. Monitor your rolling 12-month taxable turnover closely and compare Limited Company retention options.",
  },
  {
    slug: "90000",
    profit: 90000,
    label: "£90,000",
    bracketNote: "Higher Rate (40% Income Tax) & UK VAT registration threshold zone",
    planningTip:
      "At £90,000 profit, your turnover almost certainly exceeds the £90,000 UK VAT threshold (if supplying UK taxable services). Reviewing VAT registration, SIPP contributions, and incorporation is high-value at this income level.",
  },
  {
    slug: "100000",
    profit: 100000,
    label: "£100,000",
    bracketNote: "At the edge of the £100,000 Personal Allowance taper (60% effective trap)",
    planningTip:
      "Every £2 of adjusted net profit above £100,000 reduces your £12,570 Personal Allowance by £1—creating an effective 60% marginal Income Tax rate between £100,000 and £125,140. Pension contributions can bring adjusted net income back to £100,000.",
  },
  {
    slug: "110000",
    profit: 110000,
    label: "£110,000",
    bracketNote: "Inside the £100k–£125,140 Personal Allowance taper (62% effective IT + NI)",
    planningTip:
      "At £110,000 net profit, you lose £5,000 of your Personal Allowance, pushing the effective marginal rate on the £10,000 above £100k to 62% (60% Income Tax + 2% Class 4 NI). A £10,000 gross pension contribution can reclaim that entire allowance.",
  },
  {
    slug: "125000",
    profit: 125000,
    label: "£125,000",
    bracketNote: "Personal Allowance nearly eliminated (tapers to £0 at £125,140)",
    planningTip:
      "At £125,000 net profit, almost your entire £12,570 Personal Allowance has been tapered away. Retaining profits inside a Limited Company or funding a personal pension can save thousands in Income Tax at this bracket.",
  },
  {
    slug: "150000",
    profit: 150000,
    label: "£150,000",
    bracketNote: "Additional Rate (45% Income Tax + 2% Class 4 NI above £125,140, £0 Personal Allowance)",
    planningTip:
      "At £150,000 profit, you receive £0 Personal Allowance and pay 45% Additional Rate Income Tax plus 2% Class 4 NI on profit over £125,140. Most UK sole traders at this level work with an accountant to weigh a Limited Company structure and pension strategy.",
  },
];

export function getUsStateProfile(slug: string): UsStateTaxProfile | undefined {
  return US_STATE_TAX_PROFILES.find((s) => s.slug === slug);
}

export function getUkIncomeProfile(slug: string): UkIncomeProfile | undefined {
  return UK_INCOME_PROFILES.find((p) => p.slug === slug);
}
