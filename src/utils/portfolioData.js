// Single source of truth for portfolio content.
// Accuracy rule: every figure here is traceable to a workbook in /public/projects
// or a linked repository. Never invent, round up, or embellish a metric.
// No em dashes or en dashes anywhere in this file (see portfolioData.test.js).

export const profile = {
  name: 'Muhammad Auwal Abdulaziz',
  title: 'Data Analyst',
  location: 'Abuja, Nigeria',
  timezone: 'UTC+1',
  email: 'hello@ghostiemoh.com',
  availability: 'Available for freelance work. Based in Abuja, Nigeria (UTC+1), with good overlap into European and US morning hours.',
  confidentialityNote:
    'Some recent work is covered by client confidentiality and is not shown here. I can walk through the shape of it on a call.',
  github: 'https://github.com/Ghostiemoh',
  githubUser: 'Ghostiemoh',
  linkedin: 'https://www.linkedin.com/in/ghostieemoh/',
  twitter: 'https://x.com/Ghostieemoh',
  twitterUser: 'Ghostieemoh',
  telegram: 'https://t.me/Ghostiemoh',
  telegramUser: 'Ghostiemoh',
  whatsapp: 'https://wa.me/2349030754145',
  whatsappDisplay: '+234 903 075 4145',
  resume: '/resume.html',
  headline: 'I turn messy data into findings people can act on.',
  summary:
    'I clean, question, and visualise data so a decision-maker can see what matters and what to do about it. Most of my work is in Excel, SQL, and Power BI, with a second track in Solana on-chain analysis.',
  positioning:
    'The tools are just tools. The job is making the evidence clear enough to act on, and saying what the next step should be.',
  bioLine:
    'Mathematics graduate, based in Abuja. I work as a data analyst across Excel, SQL, and Power BI, and I care most about the step where a number becomes a decision.'
};

// Hero flow rail.
export const pipeline = ['Data', 'Analysis', 'Insight', 'Story', 'Decision'];

// Ways a client can engage. Data work leads; on-chain is the smaller, last item.
export const services = [
  {
    title: 'Data cleaning and validation',
    detail:
      'A messy spreadsheet or export turned into a structurally sound dataset: types, duplicates, blanks, inconsistent labels, and integrity checks such as line-item totals.',
    scope: 'Usually 3 to 5 hours',
    id: 'cleaning',
    youSend: 'The file or export, and what it will be used for.',
    youGet: [
      'The cleaned file, in the format you already work in',
      'A log of every change and check, so the result can be audited',
      'A short note on anything that could not be fixed, and why'
    ],
    proof: { label: 'X account data, filled and checked', href: '/#work' }
  },
  {
    title: 'SQL reporting layer',
    detail:
      'Your recurring questions written as reusable queries and views, so the same numbers can be re-run each month with no rework.',
    scope: 'Usually 1 to 2 days',
    id: 'sql',
    youSend: 'Read access or a schema, and the questions you ask every month.',
    youGet: [
      'Commented queries and views',
      'A short run guide, so someone else can refresh them',
      'Sample output checked against the numbers you report today'
    ],
    proof: { label: 'Asking a sales database six sharper questions', href: '/#work' }
  },
  {
    title: 'Excel or Power BI dashboard',
    detail:
      'A report built around the decision a reader has to make, with slicers for self-serve exploration and a short written read of what it shows.',
    scope: 'Usually 1 to 2 days',
    id: 'dashboard',
    youSend: 'The data, and the decision the report has to support.',
    youGet: [
      'The .pbix or .xlsx file, yours to keep and edit',
      'A written read of what the report shows and what to do next',
      'Every headline figure checked against the source rows'
    ],
    proof: { label: 'Nigeria inflation monitor', href: '/writing/nigeria-inflation-power-bi' }
  },
  {
    title: 'On-chain dashboard',
    detail:
      'A Dune dashboard on Solana DEX flow, wallet cohorts, or protocol revenue, with the query logic documented and open to fork.',
    scope: 'Scoped per question',
    id: 'onchain',
    youSend: 'The protocol, token, or wallets, and the question you need answered.',
    youGet: [
      'A public Dune dashboard',
      'Documented queries, open to fork',
      'A written read of the findings'
    ],
    proof: { label: 'The Solana DEX crash that was really one venue', href: '/writing/solana-dex-crash' }
  }
];

export const evidence = [
  {
    label: 'Education',
    value: 'B.Sc Mathematics',
    detail: 'Yusuf Maitama Sule University, Kano'
  },
  {
    label: 'Training',
    value: 'Advanced Data Analytics',
    detail: '3MTT, with Google, NITDA and Deeptech, 2025'
  },
  {
    label: 'Scope',
    value: 'SQL, Excel, Power BI, Python',
    detail: 'Cleaning, analysis, dashboards, reporting'
  },
  {
    label: 'Approach',
    value: 'Problem to recommendation',
    detail: 'Every case study ends with what to do next'
  }
];

const caseStudyList = [
  {
    id: 'CC-01',
    slug: 'call-centre-service-level',
    featured: true,
    title: 'Where a call centre was losing time, not capacity',
    outcome: 'The 20-second miss was a peak-hour queue problem, not an agent-quality one.',
    category: 'Operational analytics',
    role: '20 agents, 1,251 daily records',
    tools: ['Excel', 'PivotTables', 'Service metrics'],
    problem:
      'A 20-agent support line wanted to know whether it was missing its promise to answer calls within 20 seconds, and whether slow agents were the cause.',
    dataset:
      '1,251 agent-day records covering 20 agents over roughly 62 to 63 days each: incoming calls, answered calls, abandoned calls, and the share answered within 20 seconds.',
    process:
      'Rebuilt the raw log into a PivotTable model, then compared each agent on answer rate, speed to answer, and abandoned volume so consistent behaviour could be told apart from volume pressure.',
    finding:
      'The line answers 92.7% of calls but only 70.9% inside the 20-second target. The answer rate is tight across agents (91.7% to 94.0%); the speed varies almost twice as much (68.4% to 73.2%) and tracks how many calls were coming in, not who was on shift.',
    implication:
      'The gap is a queue-timing problem, not an agent-quality one. Adding capacity or overflow routing at the busiest intervals will move the number more than coaching individuals.',
    chart: {
      kind: 'bars',
      orientation: 'horizontal',
      axisMax: 100,
      unit: '%',
      bars: [
        { label: 'Calls answered', value: 92.7, display: '92.7%' },
        { label: 'Answered within 20s target', value: 70.9, display: '70.9%', highlight: true }
      ],
      gapNote: '21.8-point gap',
      caption:
        'Almost a quarter of answered calls arrive late rather than not at all. That points at the queue, not the agents.'
    },
    links: [
      { label: 'Workbook', href: '/projects/call-center-analysis.xlsx' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/call-center-analysis' }
    ],
    deeper: {
      checked: [
        'Answer-rate spread across the 20 agents (91.7% to 94.0%, about 2.3 points) against the service-level spread (68.4% to 73.2%, about 4.8 points).',
        'Abandoned calls per agent, which run from 968 to 1,730 against a total of 27,139.',
        'Incoming calls per agent-day, averaging 198.5, checked against where the slow answers cluster.'
      ],
      recommend: [
        'Treat the 21.8-point gap as a scheduling and routing question: staff or overflow-route the busiest intervals first.',
        'Only look at individual coaching after the peak-hour queue is handled, since the answer rate is already even.'
      ]
    }
  },
  {
    id: 'RS-02',
    slug: 'retail-sales-partial-year',
    featured: true,
    title: 'Reading a sales trend without falling for a partial year',
    outcome: 'The apparent 2016 downturn was a data coverage gap. The real trend was up.',
    category: 'Retail BI',
    role: '113,036 orders, 2011 to 2016',
    tools: ['Excel', 'PivotTables', 'Slicers'],
    problem:
      'A bike retailer wanted a read on revenue growth by year, and a view of which categories, countries, and customer ages were carrying it.',
    dataset:
      '113,036 orders spanning 2011 to 2016, with cost, price, profit, country, product category, and customer age on every row. Total revenue 85.3M dollars, total profit 32.2M dollars.',
    process:
      'Built a PivotTable model with slicers for age group, country, category, and year, then checked order counts against revenue so a high-volume, low-value year could not pass as a strong one.',
    finding:
      'Revenue climbs from 9.0M dollars in 2011 to a 20.0M-dollar peak in 2015, then shows 17.7M for 2016. But 2016 is only a partial year in the data, so the drop is a coverage gap, not a decline. Bikes alone drive 20.5M of the 32.2M-dollar profit; the United States is the largest profit market at 11.1M.',
    implication:
      'Annualise or exclude the partial 2016 period before anyone reports a downturn. When comparing years, hold category and country mix steady so a mix shift is not misread as growth.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 24,
      unit: 'M',
      prefix: '$',
      bars: [
        { label: '2011', value: 8.96, display: '$9.0M' },
        { label: '2012', value: 9.18, display: '$9.2M' },
        { label: '2013', value: 15.24, display: '$15.2M' },
        { label: '2014', value: 14.15, display: '$14.2M' },
        { label: '2015', value: 20.02, display: '$20.0M', highlight: true },
        { label: '2016', value: 17.71, display: '$17.7M', muted: true, tag: 'partial year' }
      ],
      caption:
        '2016 looks like a fall, but the data for that year stops early. The trend line is up, not down.'
    },
    links: [
      { label: 'Workbook', href: '/projects/retail-sales-dashboard.xlsx' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/retail-sales-dashboard' }
    ],
    deeper: {
      checked: [
        'Revenue and profit by year, by country, by product category, and by customer age band.',
        'Order counts next to revenue for every year, so a busy but thin year cannot read as a strong one.',
        'Category mix per year, since bikes, accessories, and clothing carry very different margins.'
      ],
      recommend: [
        'Report 2011 to 2015 as the trend and flag 2016 as incomplete, or annualise it before charting.',
        'Keep country and category mix constant in year-on-year comparisons.'
      ]
    }
  },
  {
    id: 'DX-07',
    slug: 'solana-dex-crash-that-wasnt',
    featured: true,
    title: 'The Solana DEX crash that was really one venue',
    outcome: 'An 81% market drop was a single venue. Every other Solana DEX was flat to up.',
    category: 'On-chain analytics',
    role: '40+ venues, seven months of trades',
    tools: ['Dune SQL', 'dex_solana.trades', 'Solana'],
    problem:
      'A widely repeated figure said Solana on-chain trading had collapsed: total DEX volume down about 81% from its April 2026 peak to August. The question was whether the market had actually shrunk, or whether one thing was pulling the whole number down.',
    dataset:
      'Every Solana DEX trade in the dex_solana.trades spell on Dune from February to August 2026, covering Raydium, Orca, Meteora, PumpSwap, pump.fun, Phoenix and about thirty other venues. Volume is amount_usd per trade leg, with trades at or below 0 and at or above 25,000,000 dollars dropped as outliers.',
    process:
      'Broke the monthly total down by venue, then broke the one venue that moved down by pool type, then compared the last 30 days against the same 30-day window three months earlier to see where the remaining flow had gone.',
    finding:
      'Meteora was 83.5% of all Solana DEX volume in April and 11.3% in August; its monthly volume fell from 256.8B dollars to 6.7B. Every other Solana DEX combined did 50.9B dollars in April and 52.4B in August, and stayed between 41B and 55B every month in between. Inside Meteora the drop is almost entirely one pool type: DAMM v2 constant-product pools went from 252.6B dollars in April to 918M in August, a 99.6% fall, while the main Meteora DLMM book stayed near a 4B to 5.5B band every month.',
    implication:
      'The 81% figure is accurate and misleading. The tradable market did not shrink, it rotated: PumpSwap roughly doubled to 11.7B dollars over the period and is now the largest non-market-maker venue on Solana. Report the Meteora-adjusted number, and treat the DAMM v2 drop as incentive-driven volume leaving rather than organic demand disappearing.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 320,
      unit: 'B',
      prefix: '$',
      bars: [
        { label: 'All DEXs, Apr', value: 307.7, display: '$308B' },
        { label: 'All DEXs, Aug', value: 59.2, display: '$59B' },
        { label: 'Ex-Meteora, Apr', value: 50.9, display: '$51B', highlight: true },
        { label: 'Ex-Meteora, Aug', value: 52.4, display: '$52B', highlight: true, tag: 'up on April' }
      ],
      caption:
        'The 81% fall is one venue. Take Meteora out and the rest of the Solana DEX market traded slightly more in August than at the April peak.'
    },
    links: [
      { label: 'Live dashboard', href: 'https://dune.com/ghostiemoh/solana-s-dex-crash-that-wasn-t' },
      { label: 'More on Dune', href: 'https://dune.com/ghostiemoh' }
    ],
    image: '/images/dune-dex-crash.jpg',
    imageAlt:
      'Stacked column chart from the live Dune dashboard: monthly Solana DEX volume split into Meteora and all other venues, February to August 2026.',
    imageCaption:
      'From the live dashboard on Dune. The Meteora block balloons in April and May, then nearly disappears by August, while the rest of the market holds steady.',
    deeper: {
      checked: [
        'The Meteora share of all Solana DEX volume by month: 36% in February, 83.5% at the April peak, 11.3% in August.',
        'Meteora split by pool type. DAMM v2 (cpamm) fell from 252.6B dollars in April to 918M in August; the DLMM book held near a 4B to 5.5B band every month from February on; DBC and legacy AMM pools stay under 1% of the total throughout.',
        'Trade count and unique traders against dollar volume: trades fell about 18% and unique traders rose from 7.8M to 8.8M while volume fell 81%, so the change is in notional size, not participation.',
        'The last 30 days against the same window three months earlier, per venue, to see where flow rotated.'
      ],
      recommend: [
        'Quote the Meteora-adjusted figure. Excluding Meteora, Solana DEX volume is flat to slightly up across the period.',
        'Treat the DAMM v2 unwind as incentive-sensitive until shown otherwise. The data establishes that the volume left, not why, so the cause is inference.',
        'Watch PumpSwap. It absorbed most of the freed-up flow and is now the largest non-market-maker DEX on Solana.'
      ]
    }
  },
  {
    id: 'CS-03',
    slug: 'coffee-shop-basket-not-footfall',
    featured: true,
    title: 'Revenue doubled while footfall stayed flat',
    outcome: 'Six months of revenue growth came from bigger baskets, not more visits.',
    category: 'Retail BI',
    role: '149,116 transactions, three stores',
    tools: ['Excel', 'PivotTables', 'Slicers'],
    problem:
      'A three-branch coffee retailer wanted to know what was behind six months of revenue growth, and where to put staff.',
    dataset:
      '149,116 transactions across three New York locations, with product, category, store, price, quantity, day, and hour on every row. Total revenue 698,812 dollars.',
    process:
      'Built a PivotTable model with store and category slicers, then broke transactions down by month, by weekday, by hour, and by store to separate a traffic story from a basket story.',
    finding:
      'Revenue more than doubles, from 81.7k dollars in January to 166.5k in June. Yet daily transaction counts sit within 6% of each other across every weekday, and the three stores are within 3% of each other on revenue. Coffee and tea are about 70% of all transactions, and 10:00 is the single busiest hour.',
    implication:
      'The growth is coming from basket value and product mix, not more visits. Track average transaction value and attach rate, and staff the mid-morning peak rather than spending to bring in new footfall.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 180,
      unit: 'k',
      prefix: '$',
      bars: [
        { label: 'Jan', value: 81.7, display: '$81.7k' },
        { label: 'Feb', value: 76.1, display: '$76.1k' },
        { label: 'Mar', value: 98.8, display: '$98.8k' },
        { label: 'Apr', value: 118.9, display: '$118.9k' },
        { label: 'May', value: 156.7, display: '$156.7k' },
        { label: 'Jun', value: 166.5, display: '$166.5k', highlight: true, tag: '2.0x January' }
      ],
      caption:
        'Six months, roughly double the revenue. Transaction counts barely moved, so the change is in what each customer buys.'
    },
    links: [
      { label: 'Workbook', href: '/projects/coffee-shop-sales.xlsx' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/coffee-shop-sales-dashboard' }
    ],
    deeper: {
      checked: [
        'Revenue by month against transaction count by month, so growth in value is not confused with growth in visits.',
        'Transaction counts by weekday (all near 21,000) and by store (within 3% on revenue).',
        'Category and product mix, and the hour-of-day distribution.'
      ],
      recommend: [
        'Report average transaction value and attach rate alongside revenue, since those are what moved.',
        'Schedule staff around the 10:00 peak; the three stores can share one staffing template.'
      ]
    }
  },
  {
    id: 'CP-12',
    slug: 'nigeria-inflation-monitor',
    featured: true,
    title: 'Nigeria’s inflation stopped falling in 2026, and food is why',
    outcome:
      'Headline inflation halved from its 34.8% peak and then sat near 15% for nine months. Core cooled by 4.8 points over that stretch while food heated up by 10.7, and food inflation by state ran from 34.4% in Lagos to −7.5% in Taraba.',
    category: 'Power BI',
    role: 'Self-directed, on public statistics data',
    tools: ['Power BI', 'DAX', 'TypeScript', 'D3', 'Python', 'NBS data'],
    problem:
      'After the rebase to 2024 prices, Nigeria’s inflation rate fell fast and then stopped moving. A flat headline reads like stability. The question was what was actually holding it there, which categories and which parts of the country, and whether the published rates survive being rebuilt from the indexes underneath them.',
    dataset:
      'Nine NBS consumer price index releases, January to September 2026: 24 price series nationally and for urban and rural areas back to 1995 on the 2024 base, plus food and all items inflation for 36 states and the FCT in each release.',
    process:
      'Extracted all nine workbooks into a star schema with a Python script that rebuilds 198 published inflation rates from the indexes and refuses to write the model if any disagree. Built 48 DAX measures and a four page dark report generated from code, and wrote a second custom visual in TypeScript and D3, a hex tile map of every state, because Power BI has no map that shows 37 small areas at equal weight.',
    finding:
      'Headline inflation was 15.15% in December 2025 and never left a band of 15.06% to 15.93% from January to August 2026, before easing to 14.63% in September. Over those nine months core inflation fell from 17.72% to 12.95% while food rose from 8.89% to 19.59%. Every spending category with a year of history is cooler than a year ago, but food and drinks still contributes 7.27 of the 14.63 points. Food inflation is 25.9% across South West states and 4.1% across the North East.',
    implication:
      'The plateau is a food story, and right now a southern one. Anyone reading the national rate as a sign that prices have settled is averaging a cooling core with hot food in Lagos, Imo and Ondo. Watch food inflation, and the gap between zones, in the next releases: if food cools the way core already has, the headline should resume falling.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 8,
      unit: '',
      bars: [
        { label: 'Food and drinks', value: 7.27, display: '7.27', highlight: true, tag: 'largest' },
        { label: 'Restaurants', value: 2.55, display: '2.55' },
        { label: 'Housing', value: 1.34, display: '1.34' },
        { label: 'Transport', value: 1.33, display: '1.33' },
        { label: 'Health', value: 0.72, display: '0.72' }
      ],
      caption:
        'Contribution to September 2026 headline inflation, in percentage points. Food and drinks alone accounts for half of the 14.63.'
    },
    links: [
      { label: 'Full write-up', href: 'https://ghostiemoh.com/writing/nigeria-inflation-power-bi' },
      { label: 'PDF', href: '/projects/nigeria-inflation-dashboard.pdf' },
      { label: 'Hex map visual (.pbiviz)', href: '/projects/nigeria-hex-map.pbiviz' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/nigeria-inflation-power-bi' }
    ],
    image: '/images/cpi-dashboard-2.webp',
    imageAlt:
      'Dark Power BI page titled Across Nigeria: two hex tile maps of the 36 states and the FCT coloured by food and all items inflation, three tiles naming the hottest state, the coolest state and the gap between zones, and a bar chart of food inflation by zone.',
    imageCaption:
      'The custom hex map on the live model. Lagos leads at 34.4% food inflation in September 2026; Taraba is the one state below zero.',
    deeper: {
      checked: [
        'All 198 published month on month and year on year rates for headline, food and core, January 2025 to September 2026, rebuilt from the indexes. Every one matches.',
        'The 13 spending divisions against the headline: their weights sum to 100 and their weighted indexes reproduce the all items index to within 0.005 points every month.',
        'Every month’s headline, food, core, monthly change, hottest state and coolest state in the live model against that month’s own NBS release: 54 of 54 match.',
        'All 37 states present in each of the nine state tables, and the series NBS only added with the 2024 rebase held out of any comparison that needs a year of history.'
      ],
      recommend: [
        'Report food and core next to the headline every month, since the headline alone hides that they are moving in opposite directions.',
        'Track food inflation by zone, not only nationally. The South West and North East are 21.7 points apart.',
        'Treat the January drops with care. Food prices fell 4.1% and 7.1% month on month in the last two Januaries, so a single soft month says little.'
      ]
    }
  },
  {
    id: 'NG-11',
    slug: 'nigeria-gdp-monitor',
    featured: true,
    title: 'Nigeria’s 4.43% growth hides a year of sectors trading places',
    outcome:
      'Real GDP growth barely moved, from 4.23% to 4.43%, while electricity swung 22 points, oil’s contribution more than halved, and farming and telecoms, about a third of the economy, delivered half of all growth.',
    category: 'Power BI',
    role: 'Self-directed, on public statistics data',
    tools: ['Power BI', 'DAX', 'TypeScript', 'D3', 'Python', 'NBS data'],
    problem:
      'The National Bureau of Statistics reports one headline growth rate each quarter, and most coverage stops there. The question was what that steady number is made of, sector by sector, and whether the published tables still hold together when every figure is rebuilt from the underlying levels.',
    dataset:
      'NBS Q2 2026 GDP workbook: nominal and 2019 constant price levels for 46 economic activities in 19 sectors, ten quarters from Q1 2024 to Q2 2026.',
    process:
      'Extracted the level tables into a star schema with a Python script that recomputes 312 published growth rates and refuses to write the model if any of them disagree. Derived every growth rate, share, deflator and contribution in DAX across 36 measures, generated a three page report in Nigerian flag green, and wrote a custom dumbbell visual in TypeScript and D3 because Power BI does not ship one.',
    finding:
      'Headline real growth rose only 0.20 points. Underneath it, the four fastest sectors of 2025 all slowed hard: electricity and gas went from 11.5% growth to a 10.6% contraction, transport fell from 22.1% to 5.7%, and mining from 20.9% to 6.4%. Oil’s contribution to growth fell from 0.72 to 0.30 points while the non-oil economy’s rose from 3.52 to 4.14. Agriculture (1.15 points) and information and communication (1.08) together delivered just over half of the 4.43 from about a third of the economy. Nominal GDP grew 18.43%, and 13.40 points of that is the GDP deflator.',
    implication:
      'Read the headline next to sector contributions, not instead of them. This year’s steady rate is the net of a power sector in contraction and an oil sector cooling sharply, covered by non-oil growth, and that mix matters more for planning than the 0.20 point change. Rebuilding the tables also surfaced a ₦10.16 billion gap in the NBS Q4 2024 nominal total, worth flagging to anyone who uses the published sums directly.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 1.2,
      unit: '',
      bars: [
        { label: 'Agriculture', value: 1.15, display: '1.15', highlight: true, tag: 'largest' },
        { label: 'ICT', value: 1.08, display: '1.08', highlight: true },
        { label: 'Real estate', value: 0.48, display: '0.48' },
        { label: 'Trade', value: 0.44, display: '0.44' },
        { label: 'Finance', value: 0.3, display: '0.30' }
      ],
      caption:
        'Contribution to Q2 2026 real growth, in percentage points. Agriculture and ICT account for 2.22 of the 4.43 point headline between them; electricity and gas, not shown, took 0.13 off it.'
    },
    links: [
      { label: 'Full write-up', href: 'https://ghostiemoh.com/writing/nigeria-gdp-power-bi' },
      { label: 'PDF', href: '/projects/nigeria-gdp-dashboard.pdf' },
      { label: 'Custom visual (.pbiviz)', href: '/projects/shift-dumbbell.pbiviz' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/nigeria-gdp-power-bi' }
    ],
    image: '/images/gdp-dashboard-2.webp',
    imageAlt:
      'Power BI page titled Sector Shifts: a custom dumbbell chart comparing each sector’s real growth a year apart, sorted by the size of the change, three tiles naming the fastest growing sector, the biggest contributor and the biggest drag, and a bar chart of contribution to growth by sector.',
    imageCaption:
      'The custom dumbbell visual on the live model. Electricity and gas leads the page with a 22.1 point swing from growth to contraction.',
    deeper: {
      checked: [
        'All 312 sector and activity growth rates derived from the levels against the rates NBS printed. The largest gap across all 312 is zero to five decimal places.',
        'The 46 activity levels against the published GDP totals for every quarter. They match everywhere except Q4 2024 nominal, where the printed total sits ₦10.16 billion above its own components and above what the 2024 annual total implies.',
        'The nineteen sector contributions against the headline, to confirm they add back to 4.43 exactly, and the report scorecard totals (₦119.29 trillion, 4.43%) against the NBS release.',
        'Oil against non-oil using the single NBS activity Crude Petroleum and Natural Gas, with refining left inside manufacturing, which is how NBS classifies it.'
      ],
      recommend: [
        'Quote sector contributions next to the headline rate each quarter, since the rate alone hides which parts of the economy are carrying it.',
        'Report nominal and real growth together: 13.40 of the 18.43 points of naira growth this quarter is price change.',
        'Watch electricity and gas as the leading drag. It is about 1% of GDP but moved 22 points in a year, the largest swing of any sector.'
      ]
    }
  },
  {
    id: 'NT-09',
    slug: 'nigeria-telecoms-subscriptions',
    featured: true,
    title: 'Nigeria’s telecoms market is not two billion subscriptions',
    outcome:
      'The 2 billion headline on the report is seven quarters added together. Every quarter on its own runs 287 to 327 million, and the most recent quarter is the highest of the seven, well past its level before a 2024 disconnection exercise briefly cut the market by 6%.',
    category: 'Power BI',
    role: 'Self-directed, on public regulator data',
    tools: ['Power BI', 'Power Query', 'DAX', 'NBS data'],
    problem:
      'The telecoms regulator in Nigeria publishes quarterly subscriber counts by operator and by state, across 13 reporting operators. Turned into a report, the raw total reads 2 billion subscriptions, a number that needs unpacking before anyone repeats it.',
    dataset:
      'NBS quarterly telecoms statistics, Q2 2024 through Q4 2025, for 13 reporting operators across 36 states, the FCT, and the six geopolitical zones.',
    process:
      'Modelled the quarterly extracts into Power BI, built measures for subscriptions, market share, and quarter-on-quarter change, then split the report into a market overview, an operator landscape, geographic coverage, and a growth page, checking each page total against the source rows before publishing.',
    finding:
      'The total card on the overview page reads 2 billion subscriptions. That figure sums all seven quarters together; each quarter on its own runs 287 to 327 million. Read one quarter at a time, subscriptions dropped 6.4% in Q3 2024, the point the report itself flags as the NIN-SIM disconnection exercise rather than a data error, then climbed in four of the following five quarters, dipping only slightly in Q2 2025, to close at 327.5 million in Q4 2025, the highest quarter in the whole window and 13.9% above the Q3 2024 low. MTN holds just over half the market at 52.1%, Airtel a third at 34.3%, and Lagos state alone accounts for more subscriptions than Kano and Ogun combined, the next two largest.',
    implication:
      'Quote the per-quarter figure, not the summed one, and say so explicitly whenever a report totals a time series instead of taking its latest point. On this data the story is a full recovery past the pre-disruption level, not a clean straight line back up.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 350,
      unit: 'M',
      bars: [
        { label: 'Q2 2024', value: 307.1, display: '307.1M' },
        { label: 'Q3 2024', value: 287.5, display: '287.5M', muted: true, tag: 'NIN-SIM dip' },
        { label: 'Q4 2024', value: 303.9, display: '303.9M' },
        { label: 'Q1 2025', value: 314.5, display: '314.5M' },
        { label: 'Q2 2025', value: 312.6, display: '312.6M' },
        { label: 'Q3 2025', value: 314.2, display: '314.2M' },
        { label: 'Q4 2025', value: 327.5, display: '327.5M', highlight: true, tag: 'highest quarter' }
      ],
      caption:
        'Seven quarters, in the order they actually happened. The 2 billion figure elsewhere in the report is these bars added together, not a subscriber count.'
    },
    links: [
      { label: 'PDF', href: '/projects/nigeria-telecoms-dashboard.pdf' },
      { label: 'PBIX file', href: '/projects/nigeria-telecoms-dashboard.pbix' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/nigeria-telecoms-power-bi' }
    ],
    image: '/images/telecom-dashboard.webp',
    imageAlt:
      'Power BI report page titled Growth and Momentum: a subscriptions trend line, quarter-on-quarter growth bars, an internet attach rate trend, and a quarterly summary table, with a note that the Q3 2024 contraction is the NIN-SIM disconnection exercise, not a data error.',
    imageCaption:
      'The analyst note is written directly into the report: the Q3 2024 dip is a regulatory event, not a data problem.',
    deeper: {
      checked: [
        'The total-subscriptions card on the overview page against the sum of the seven quarterly rows in the underlying table, to confirm the 2 billion figure is a rollup, not a snapshot.',
        'Each operator share in a single quarter (MTN 52.1%, Airtel 34.3%, Glo 11.7%) against the same shares in the cumulative total, to check the mix does not shift when read correctly.',
        'The quarter-on-quarter growth rate for all seven quarters against the note the report itself carries on the Q3 2024 NIN-SIM disconnection exercise, to see whether the recovery is a real trend or a rebound off one bad quarter.',
        'State and zone splits, Lagos, Kano, and Ogun leading, the South West the largest zone at 28.3%, against the national total, to see where coverage actually concentrates.'
      ],
      recommend: [
        'Report the latest single quarter as the headline figure, and label any summed total explicitly as a total across periods.',
        'Keep the analyst note on the Q3 2024 contraction attached to the chart itself, not only in a caption, since a reader who only sees the trend line would otherwise read it as a crash.',
        'Fix the quarter axis to sort by calendar order rather than by value; on two of the four pages it currently sorts out of sequence, which would mislead anyone scanning quickly.'
      ]
    }
  },
  {
    id: 'UM-10',
    slug: 'umrah-q1-2026-divergence',
    featured: true,
    title: 'Ramadan makes one half of Umrah surge and the other half shrink',
    outcome:
      'Internal Umrah performers more than tripled into Ramadan while arrivals from abroad fell in every month of the same quarter, the opposite of what one combined total would suggest.',
    category: 'Power BI',
    role: 'Self-directed, on public regulator data',
    tools: ['Power BI', 'Power Query', 'DAX', 'GASTAT data'],
    problem:
      'Saudi Arabia’s statistics authority publishes quarterly Umrah performer counts split only into two groups: people already inside the country and people arriving from abroad. Turned into a report, the combined total does not say which half is driving it, or whether Ramadan affects both groups the same way.',
    dataset:
      'GASTAT Q1 2026 Umrah statistics: 15,233,767 performers, split into 9,464,496 already inside Saudi Arabia (internal) and 5,769,271 arriving from abroad (external), broken out by month, gender, age band, port of entry, and Saudi region.',
    process:
      'Modelled the cross-tab release into Power BI, replacing 30 raw sheets and their duplicated print-area tables with a clean star schema, then built five pages: overall scale, who the external arrivals are, how they enter the country, the Ramadan month-on-month effect, and an explicit gap page for what the data cannot say about Nigeria.',
    finding:
      'Ramadan 2026 began 17 February. Internal performers, those already inside Saudi Arabia, rose from 1,301,343 in January to 4,558,570 in February, more than tripling, before easing to 3,604,583 in March. Arrivals from abroad moved the opposite way in every one of the same three months: 2,237,418 in January, 2,141,723 in February, and 1,390,130 in March, a 37.9% fall from the start of the quarter to the end. Of the people who did arrive from abroad, 86.0% came by air against 13.6% by land and 0.4% by sea, and the group skewed slightly female at 51.8%.',
    implication:
      'A single "Ramadan brings pilgrims" framing hides that the effect runs in opposite directions depending on whether someone is already in the country. Anyone planning around this data, for capacity, staffing, or connectivity at the point of entry, needs the internal and external series read separately, not folded into one combined trend.',
    chart: {
      kind: 'bars',
      orientation: 'vertical',
      axisMax: 2.5,
      unit: 'M',
      bars: [
        { label: 'Jan', value: 2.24, display: '2.24M' },
        { label: 'Feb', value: 2.14, display: '2.14M' },
        { label: 'Mar', value: 1.39, display: '1.39M', highlight: true, tag: 'Ramadan low' }
      ],
      caption:
        'Arrivals from abroad fell every month through Ramadan (17 February). Internal performers moved the opposite way over the same three months, from 1.30M in January to a 4.56M peak in February.'
    },
    links: [
      { label: 'PDF', href: '/projects/umrah-dashboard.pdf' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/umrah-dashboard-power-bi' }
    ],
    image: '/images/umrah-dashboard.webp',
    imageAlt:
      'Power BI report page titled The Ramadan Effect: KPI cards for internal and external performers and their month-on-month growth, a divergence line chart showing internal performers rising while external arrivals fall, a trip-type breakdown by month, and a monthly summary table.',
    imageCaption:
      'The report’s own line chart shows the divergence directly: internal performers curve up toward Ramadan while the external line bends down over the same three months.',
    deeper: {
      checked: [
        'The internal and external monthly totals against the report’s own Monthly Summary table, since the two series move in opposite directions across the same three months rather than tracking together.',
        'The external gender and port-of-entry splits (51.8% female, 86.0% by air) against the underlying age-band and month cuts, to see whether those shares held steady across the quarter rather than being driven by one month.',
        'Whether GASTAT’s release supports splitting the 5,769,271 external arrivals by country of origin. It does not, so a Nigeria-specific volume is not something this dataset can answer directly.',
        'NAHCON’s licensed-operator register and 2023 IATA route-level air travel data as two independent ways to estimate a Nigeria figure anyway, and whether they agreed with each other.'
      ],
      recommend: [
        'Report internal and external Umrah performers as two separate series. A single combined total or a single combined trend line hides that Ramadan moves them in opposite directions.',
        'Where a public dataset cannot answer a question, for instance Nigeria’s actual pilgrim volume, state the honest range (80,000 to 150,000 a year) and the method behind it, not a single invented point figure.'
      ]
    }
  },
  {
    id: 'CW-08',
    slug: 'x-account-enrichment',
    featured: false,
    title: '740 rows of X account data, filled and checked',
    outcome:
      'All 740 tweet links resolved to display names, 735 to live follower counts, and the five that failed were named and explained.',
    category: 'Client work',
    role: 'Paid engagement, over Telegram',
    tools: ['Google Sheets', 'X', 'Data enrichment'],
    problem:
      'A client had five sheets holding about 740 rows, each row a link to a tweet. Every row needed the account current X display name and follower count added.',
    dataset: '740 rows of tweet URLs across five sheets.',
    process:
      'Opened each linked account, wrote the display name and current follower count back into the sheet, and checked every link that did not resolve rather than leaving a blank.',
    finding:
      'Display names for all 740 accounts. Follower counts for 735. The other five were suspended accounts, listed by handle in the handover so the client knew exactly what was missing and why.',
    implication:
      'Delivered in about forty-five minutes, accepted with no revisions, and paid on the spot: 150 dollars in USDC. Not deep analysis, but the fast, complete, clearly-reported turnaround that repeat work is built on.'
  },
  {
    id: 'DC-04',
    slug: 'decodelabs-data-cleaning',
    featured: false,
    title: 'DecodeLabs: getting 1,200 orders analysis-ready',
    outcome: '1,200 orders validated to zero duplicates, key conflicts, or arithmetic errors.',
    category: 'Data preparation',
    role: 'DecodeLabs Global virtual internship, project 1',
    tools: ['Python', 'openpyxl', 'pandas', 'Excel'],
    problem:
      'A sales export had to be cleaned and structurally sound before any reporting could be trusted.',
    dataset: '1,200 sales orders with inconsistent formats, blank coupon codes, and an unstructured cell range.',
    process:
      'Scripted the clean in Python (openpyxl and pandas): audited for duplicates and key conflicts, imputed 309 blank CouponCode values as "None", applied currency formatting, validated that TotalPrice equals Quantity times UnitPrice on every row, and converted the range into a named, filterable Excel table.',
    finding:
      'Zero duplicate rows, zero primary-key conflicts, and zero arithmetic discrepancies across all 1,200 records after the pass.',
    implication:
      'This is the invisible work that makes a later dashboard number defensible. Every figure downstream now traces back to a checked row.',
    links: [
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/decodelabs-internship-project-1' }
    ]
  },
  {
    id: 'SQ-05',
    slug: 'decodelabs-sql-insights',
    featured: false,
    title: 'DecodeLabs: asking a sales database six sharper questions',
    outcome: 'Six reusable queries that turn a flat export into a monthly reporting layer.',
    category: 'SQL analytics',
    role: 'DecodeLabs Global virtual internship, project 3',
    tools: ['SQL', 'Aggregation', 'Window logic'],
    problem:
      'The same 1,200-order dataset needed to be queried directly so seasonality, fulfilment, and coupon behaviour could be inspected from one place.',
    dataset: 'A single transactions table, 14 columns, loaded for query-based analysis.',
    process:
      'Wrote six query patterns: headline metrics, product revenue ranking, an order-status funnel with percentage splits, a year-on-year comparison locked to the January to June window so seasonality cannot distort it, coupon performance against return rate, and high-value outliers past the IQR upper bound of 3,330.41 dollars.',
    finding:
      'The six queries turn a flat export into a reusable reporting layer: the same questions can be re-run on next month with no rework.',
    implication:
      'Moving the logic into SQL is what makes analysis repeatable instead of a one-off spreadsheet.',
    links: [
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/decodelabs-internship-project-3' }
    ]
  },
  {
    id: 'PB-06',
    slug: 'apocalypse-sales-power-bi',
    featured: false,
    title: 'A four-page Power BI model, rebuilt from one flat export',
    outcome:
      'Revenue fell every month while margin held flat, and the best-margin product was not the best seller.',
    category: 'Power BI',
    role: 'Build from a supplied dataset',
    tools: ['Power BI', 'Power Query', 'DAX', 'Star schema'],
    problem:
      'A raw sales export needed to become a report that reads on its own: revenue, margin, the customer base, and the trend, each readable at a glance and drillable into.',
    dataset:
      'A supplied training dataset covering 3,001 units sold to 4 customers across January to March 2022, with cost, price, order date, and buyer age group on each underlying record.',
    process:
      'Shaped the export into a star schema with Power Query, wrote DAX measures for revenue, cost, profit, and margin, then built four pages: an executive overview, product profitability, customer and buyer insights, and a monthly trend, each with drill-down.',
    finding:
      'Revenue fell every month: 39,426.89 dollars in January, 30,938.89 in February, 17,579.31 in March. Margin barely moved over the same stretch, 49.3% to 49.4% to 48.2%, so the drop is a volume problem, not a pricing or cost one. At the product level, the Weatherproof Jacket sold the fewest units of the top six, 265, but earned the most revenue and profit: a 61.8% margin against 28.7% for the Stainless Steel Axe on similar revenue. The dataset is a training one, so this is a Power BI workflow proof, not a client result.',
    implication:
      'When revenue drops and margin does not, look at volume before touching price. Rank products by margin as well as by revenue, since the two point at different items here.',
    links: [
      { label: 'PDF', href: '/projects/apocalypse-dashboard.pdf' },
      { label: 'Repository', href: 'https://github.com/Ghostiemoh/apocalypse-food-prep-power-bi' }
    ],
    image: '/images/powerbi-apocalypse.webp',
    imageAlt:
      'Power BI executive overview for Apocalypse Food Prep: KPI cards for revenue, profit, and margin, a declining monthly revenue trend, revenue by product, and a customer revenue share donut.',
    imageCaption:
      'Page one of four. Revenue by product and by customer sit next to the monthly trend that turned out to be a volume story, not a margin one.'
  }
];

// Newest first: the number in each id is the order the case study was added.
export const caseStudies = [...caseStudyList].sort(
  (a, b) => Number(b.id.split('-')[1]) - Number(a.id.split('-')[1])
);

export const shelf = [
  {
    group: 'SQL',
    items: [
      {
        name: 'COVID-19 data exploration',
        detail: 'CTEs, window functions, and views over global case and vaccination data.',
        href: 'https://github.com/Ghostiemoh/SQL-Inputs'
      },
      {
        name: 'Nashville housing cleaning',
        detail: 'De-duplication, null handling, address splitting, and a BULK INSERT load.',
        href: 'https://github.com/Ghostiemoh/SQL-Inputs'
      }
    ]
  },
  {
    group: 'Excel and BI',
    items: [
      {
        name: 'Bicycle sales performance',
        detail: '1,000 customers, 48% purchase rate, segmented by region, commute, and occupation.',
        href: 'https://github.com/Ghostiemoh/bicycle-sales-performance'
      },
      {
        name: 'Excel Beginners Practice Lab',
        detail: '12 self-correcting workbooks with live formula validation against a hidden key.',
        href: 'https://github.com/Ghostiemoh/excel-beginners-practice-lab'
      }
    ]
  },
  {
    group: 'On-chain',
    items: [
      {
        name: 'Solana DEX, stablecoin and network dashboards on Dune',
        detail: 'Eight public dashboards on DEX volume and market share, stablecoin supply, Pump.fun, network health, and cross-chain flow, built on dex_solana.trades and related spells.',
        href: 'https://dune.com/ghostiemoh'
      },
      {
        name: 'Solana wallet and venture-flow investigations',
        detail: 'Wallet clustering, a dump blacklist, and MarginFi protocol analytics.',
        href: 'https://github.com/Ghostiemoh/Blockchain-Analysis'
      },
      {
        name: 'Solana Analytics Skill',
        detail: 'A coding-agent skill for Dune and Flipside SQL, IDL decoding, and holder analysis.',
        href: 'https://github.com/Ghostiemoh/solana-analytics-skill'
      }
    ]
  },
  {
    group: 'Side projects',
    layout: 'cards',
    note: 'Built to sharpen the craft, not products for sale. They show how I think about tooling and reproducible process.',
    items: [
      {
        name: 'Nexora',
        detail: 'A study in local-first data tooling: spreadsheet cleaning, SQL, and reporting that runs entirely in the browser.',
        repo: 'https://github.com/Ghostiemoh/nexora',
        live: 'https://nexora-analytics.vercel.app',
        preview: 'grid'
      },
      {
        name: 'Wavefront',
        detail: 'Tracks which Solana market narratives are forming and decaying, on Birdeye data.',
        repo: 'https://github.com/Ghostiemoh/wavefront',
        live: 'https://wavefront-gray.vercel.app',
        preview: 'signal'
      },
      {
        name: 'Sunboard',
        detail: 'Token intelligence dashboard: market view, liquidity depth, holder distribution.',
        repo: 'https://github.com/Ghostiemoh/sunboard',
        live: 'https://sunboard.vercel.app',
        preview: 'gauge'
      }
    ]
  },
  {
    group: 'Teaching',
    items: [
      {
        name: '30-day Excel, SQL and Power BI series',
        detail: 'A daily curriculum with exercise templates and datasets.',
        href: 'https://github.com/Ghostiemoh/Excel-SQL-Mastery-Template'
      }
    ]
  }
];

export const method = [
  {
    step: '01',
    title: 'Collect',
    text: 'Pin down the question, find the data behind it, and note what that data can and cannot answer.'
  },
  {
    step: '02',
    title: 'Clean',
    text: 'Fix structure, types, blanks, duplicates, and inconsistent labels so the numbers can be trusted.'
  },
  {
    step: '03',
    title: 'Analyse',
    text: 'Segment, aggregate, and compare. Check whether a difference is real or just noise.'
  },
  {
    step: '04',
    title: 'Explain',
    text: 'Turn the result into a chart, a plain sentence, and a recommendation someone can act on.'
  }
];

export const capabilities = [
  {
    title: 'Data cleaning and validation',
    description:
      'Standardising messy spreadsheets and transactional exports: dates, categories, missing values, duplicates, and integrity checks such as line-item totals.'
  },
  {
    title: 'SQL analysis',
    description:
      'Querying transactional data with joins, CTEs, window functions, and views to answer operational and commercial questions.'
  },
  {
    title: 'Dashboards and BI',
    description:
      'Excel and Power BI reports built around the decision a reader needs to make, with slicers for self-serve exploration.'
  },
  {
    title: 'On-chain data',
    description:
      'Wallet activity, token flow, and governance participation across Solana, using Dune and Flipside SQL.'
  }
];

export const credentials = [
  {
    title: 'B.Sc (Education) Mathematics',
    issuer: 'Yusuf Maitama Sule University, Kano',
    year: '2023'
  },
  {
    title: 'Advanced Data Analytics',
    issuer: '3MTT, with Google, NITDA and Deeptech',
    year: '2025',
    href: 'https://app.3mtt.training/verify?id=FE/24/4155597910'
  },
  {
    title: 'Data Analytics Virtual Internship',
    issuer: 'DecodeLabs Global',
    year: '2026'
  },
  {
    title: 'Claude Code 101, Claude 101, Agent Skills',
    issuer: 'Anthropic',
    year: '2026'
  },
  {
    title: 'Introduction to Data Analytics',
    issuer: 'Simplilearn, SkillUp',
    year: '2023',
    href: '/legacy/Certificates/2.jpg'
  },
  {
    title: 'Blockchain Professional, BIP Cohort 1',
    issuer: 'NITDA, Dominium Academy and BSV Blockchain',
    year: '2023',
    href: '/legacy/Certificates/3.png'
  },
  {
    title: 'Digital Literacy for All',
    issuer: 'NITDA',
    year: '2025',
    href: '/legacy/Certificates/4.html'
  }
];

// ------------------------------------------------------------ /services page
// How an engagement runs. No promised response times or prices: quotes are
// written per brief.
export const engagementSteps = [
  {
    title: 'Brief',
    detail: 'You send the question, the data or a sample of it, and a deadline. The form below writes the email for you.'
  },
  {
    title: 'Scope',
    detail: 'I reply with what I can deliver, how long it takes, and a quote. Nothing starts until you agree to it.'
  },
  {
    title: 'Build and check',
    detail: 'The work is done in the tools you already use, and every headline figure is checked against the source rows before it reaches you.'
  },
  {
    title: 'Handover',
    detail: 'You get the files, a written read of what they show, and the next step I would take if it were my decision.'
  }
];

export const faqs = [
  {
    q: 'What do you need from me to quote?',
    a: 'The question you are trying to answer, a sample of the data (even a screenshot of the columns helps), and when you need it. That is usually enough to scope the work.'
  },
  {
    q: 'Which tools do you work in?',
    a: 'Excel, SQL, and Power BI for most work, and Dune for on-chain analysis. You keep every file, in a format you can open and edit yourself.'
  },
  {
    q: 'Is my data kept private?',
    a: 'Yes. Client work is not shown on this site or anywhere else without your permission, which is why some recent work is not listed here.'
  },
  {
    q: 'What time zone are you in?',
    a: 'Abuja, Nigeria (UTC+1), with good overlap into European and US morning hours.'
  },
  {
    q: 'Can I see work like mine first?',
    a: 'Every package links to a finished example, and the case studies on the homepage show the full path from question to recommendation.'
  }
];

// ------------------------------------------------------- /nigeria data desk
// Every figure below is quoted from the case study named in caseSlug, which in
// turn traces to the NBS workbooks in the linked repository. The test file
// checks that every number here appears in that case study's own text.
export const dataDesk = [
  {
    id: 'inflation',
    caseSlug: 'nigeria-inflation-monitor',
    indicator: 'Inflation',
    period: 'September 2026',
    source: 'NBS consumer price index',
    cadence: 'NBS publishes the CPI monthly.',
    headline: { label: 'Headline inflation, year on year', value: '14.63%' },
    figures: [
      { label: 'Food inflation', value: '19.59%' },
      { label: 'Core inflation', value: '12.95%' },
      { label: 'Food inflation, Lagos', value: '34.4%' }
    ],
    read:
      'Headline inflation sat between 15.06% and 15.93% from January to August before easing in September. Underneath it, core cooled while food heated up, and food and drinks alone contributes 7.27 of the 14.63 points.',
    watch:
      'Food inflation, and the gap between zones. If food cools the way core already has, the headline should resume falling.',
    writing: '/writing/nigeria-inflation-power-bi',
    repo: 'https://github.com/Ghostiemoh/nigeria-inflation-power-bi',
    pdf: '/projects/nigeria-inflation-dashboard.pdf'
  },
  {
    id: 'gdp',
    caseSlug: 'nigeria-gdp-monitor',
    indicator: 'GDP',
    period: 'Q2 2026',
    source: 'NBS quarterly GDP',
    cadence: 'NBS publishes GDP quarterly.',
    headline: { label: 'Real GDP growth, year on year', value: '4.43%' },
    figures: [
      { label: 'Nominal GDP', value: '₦119.29 trillion' },
      { label: 'Nominal growth', value: '18.43%' },
      { label: 'Non-oil contribution', value: '4.14 points' }
    ],
    read:
      'The headline rose only 0.20 points, but agriculture (1.15 points) and ICT (1.08) delivered just over half of all growth, while electricity and gas went from 11.5% growth to a 10.6% contraction.',
    watch:
      'Electricity and gas as the leading drag, and how much of nominal growth is price change: 13.40 of the 18.43 points this quarter.',
    writing: '/writing/nigeria-gdp-power-bi',
    repo: 'https://github.com/Ghostiemoh/nigeria-gdp-power-bi',
    pdf: '/projects/nigeria-gdp-dashboard.pdf'
  },
  {
    id: 'telecoms',
    caseSlug: 'nigeria-telecoms-subscriptions',
    indicator: 'Telecoms',
    period: 'Q4 2025',
    source: 'NBS quarterly telecoms statistics',
    cadence: 'NBS publishes telecoms data quarterly.',
    headline: { label: 'Mobile subscriptions in the quarter', value: '327.5 million' },
    figures: [
      { label: 'MTN share', value: '52.1%' },
      { label: 'Airtel share', value: '34.3%' },
      { label: 'Glo share', value: '11.7%' }
    ],
    read:
      'The highest quarter in the seven on record here, 13.9% above the Q3 2024 low that followed the NIN-SIM disconnection exercise.',
    watch:
      'Quote the latest single quarter. The 2 billion figure seen elsewhere is seven quarters added together, not a subscriber count.',
    writing: '/writing/nigeria-telecoms-power-bi',
    repo: 'https://github.com/Ghostiemoh/nigeria-telecoms-power-bi',
    pdf: '/projects/nigeria-telecoms-dashboard.pdf'
  }
];

// ----------------------------------------------------------- /tools page
// Free downloads. `size` is checked against the real file by the test suite.
export const tools = [
  {
    group: 'Power BI custom visuals',
    note: 'Import into Power BI Desktop with "Import a visual from a file". Built in TypeScript and D3.',
    items: [
      {
        name: 'Nigeria hex tile map',
        detail:
          'All 36 states and the FCT as equal-sized hex tiles, so Lagos and the smallest state carry the same visual weight. Built because Power BI has no map that shows 37 small areas at equal weight.',
        href: '/projects/nigeria-hex-map.pbiviz',
        kind: '.pbiviz',
        size: '25 KB',
        seen: { label: 'Used in the inflation monitor', href: '/writing/nigeria-inflation-power-bi' }
      },
      {
        name: 'Shift dumbbell',
        detail:
          'Compares every category at two points in time and sorts by the size of the change, so the biggest movers lead the chart. Power BI does not ship a dumbbell chart.',
        href: '/projects/shift-dumbbell.pbiviz',
        kind: '.pbiviz',
        size: '29 KB',
        seen: { label: 'Used in the GDP monitor', href: '/writing/nigeria-gdp-power-bi' }
      }
    ]
  },
  {
    group: 'Report files',
    items: [
      {
        name: 'Nigeria telecoms report',
        detail: 'The full Power BI file behind the telecoms case study: operators, states, zones, and quarter on quarter change.',
        href: '/projects/nigeria-telecoms-dashboard.pbix',
        kind: '.pbix',
        size: '70 KB',
        seen: { label: 'Read the write-up', href: '/writing/nigeria-telecoms-power-bi' }
      }
    ]
  },
  {
    group: 'Practice workbooks',
    note: 'Real case study files. Open them, take the pivots apart, and try to reach the same finding.',
    items: [
      {
        name: 'Call centre service levels',
        detail: '20 agents and 1,251 daily records. The finding: a peak-hour queue problem, not an agent-quality one.',
        href: '/projects/call-center-analysis.xlsx',
        kind: '.xlsx',
        size: '46 KB',
        seen: { label: 'Read the write-up', href: '/writing/call-centre-service-levels' }
      },
      {
        name: 'Bicycle sales performance',
        detail: '1,000 customers, segmented by region, commute, and occupation.',
        href: '/projects/bike-sales.xlsx',
        kind: '.xlsx',
        size: '674 KB',
        seen: { label: 'Repository', href: 'https://github.com/Ghostiemoh/bicycle-sales-performance' }
      },
      {
        name: 'Retail sales, 2011 to 2016',
        detail: '113,036 orders, and a partial year that looks like a downturn until you check the coverage.',
        href: '/projects/retail-sales-dashboard.xlsx',
        kind: '.xlsx',
        size: '11.4 MB',
        seen: { label: 'See the case study', href: '/#work' }
      },
      {
        name: 'Coffee shop sales',
        detail: '149,116 transactions across three stores, where revenue grew from bigger baskets, not more visits.',
        href: '/projects/coffee-shop-sales.xlsx',
        kind: '.xlsx',
        size: '15.3 MB',
        seen: { label: 'See the case study', href: '/#work' }
      }
    ]
  },
  {
    group: 'Templates and kits',
    note: 'Open source on GitHub.',
    items: [
      {
        name: 'Excel Beginners Practice Lab',
        detail: '12 self-correcting workbooks with live formula validation against a hidden key.',
        href: 'https://github.com/Ghostiemoh/excel-beginners-practice-lab',
        kind: 'GitHub'
      },
      {
        name: '30-day Excel, SQL and Power BI series',
        detail: 'A daily curriculum with exercise templates and datasets.',
        href: 'https://github.com/Ghostiemoh/Excel-SQL-Mastery-Template',
        kind: 'GitHub'
      },
      {
        name: 'Solana Analytics Skill',
        detail: 'A coding-agent skill for Dune and Flipside SQL, IDL decoding, and holder analysis.',
        href: 'https://github.com/Ghostiemoh/solana-analytics-skill',
        kind: 'GitHub'
      }
    ]
  }
];

// Writing series, shown as filters on /writing. Every post names one in its
// frontmatter as `series:`.
export const writingSeries = [
  { id: 'nigeria', label: 'Nigeria in numbers' },
  { id: 'onchain', label: 'On-chain' },
  { id: 'business', label: 'Business dashboards' }
];
