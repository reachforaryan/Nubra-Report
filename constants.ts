import type { NavItem, ChartData } from './types';

export const SECTIONS: NavItem[] = [
  { id: 'summary', label: 'Executive Summary' },
  { id: 'market', label: 'Market Landscape' },
  { id: 'audience', label: 'Target Audience' },
  { id: 'competition', label: 'Competitive Analysis' },
  { id: 'tech', label: 'Technology Frontier' },
  { id: 'roadmap', label: 'Strategic Roadmap' },
  { id: 'gtm', label: 'Go-to-Market Strategy' },
  { id: 'cited', label: 'Works Cited' },
];

export const YOUNG_INVESTOR_PREFERENCE_DATA: ChartData[] = [
    { name: 'Stocks', value: 45 },
    { name: 'Fixed Deposits', value: 25 },
    { name: 'Mutual Funds', value: 20 },
    { name: 'Other', value: 10 },
];

export const GENDER_DISPARITY_DATA: ChartData[] = [
    { name: 'Men', value: 89.9 },
    { name: 'Women', value: 10.1 },
];

export const DERIVATIVES_LOSS_DATA: ChartData[] = [
    { name: 'Traders with Net Loss', value: 91 },
    { name: 'Traders with Net Profit', value: 9 },
];

export const CRYPTO_ADOPTION_MOTIVATION_DATA: ChartData[] = [
    { name: 'Long-Term Wealth Building', value: 64 },
    { name: 'Short-Term Speculation', value: 12 },
    { name: 'Other', value: 24 },
];

export const COMPETITIVE_MATRIX_DATA = [
  { category: 'Core Trading', feature: 'Basic Equity & Derivatives', nubra: '✓', zerodha: '✓', groww: '✓', upstox: '✓', opportunity: 'Achieve parity in execution speed and reliability.' },
  { category: 'Core Trading', feature: 'Advanced Order Types (GTT)', nubra: '✗', zerodha: '✓', groww: '—', upstox: '—', opportunity: 'Implement to cater to intermediate traders.' },
  { category: 'Core Trading', feature: 'Advanced Option Chain', nubra: '✗', zerodha: '✓', groww: '✗', upstox: '—', opportunity: 'Essential for attracting serious options traders.' },
  { category: 'Advanced Tools', feature: 'API Access', nubra: '✗', zerodha: '✓', groww: '✗', upstox: '—', opportunity: 'High Priority. Foundational for the technologist segment.' },
  { category: 'Advanced Tools', feature: 'Low-Code Algo Builder', nubra: '✗', zerodha: '✗', groww: '✗', upstox: '✗', opportunity: 'Key Differentiator. Greenfield opportunity.' },
  { category: 'Advanced Tools', feature: 'Backtesting Engine', nubra: '✗', zerodha: '✗', groww: '✗', upstox: '✗', opportunity: 'Key Differentiator. Critical component.' },
  { category: 'Community', feature: 'Compliant Social/Copy Trading', nubra: '✗', zerodha: '✗', groww: '✗', upstox: '✗', opportunity: 'Key Differentiator. High potential if executed in SEBI framework.' },
  { category: 'Analytics & AI', feature: 'Generative AI Assistant', nubra: '✗', zerodha: '—', groww: '—', upstox: '✗', opportunity: 'Key Differentiator. Leverage research DNA to build a superior tool.' },
  { category: 'Crypto', feature: 'Crypto Tax & Portfolio Tools', nubra: '✗', zerodha: '✗', groww: '✗', upstox: '✗', opportunity: 'High Priority. Solves a major unaddressed pain point.' },
  { category: 'Education', feature: 'Integrated Learning Modules', nubra: '✗', zerodha: '—', groww: '—', upstox: '—', opportunity: 'Create a seamless learn-and-invest workflow.' },
];

export const USD_INR_HISTORICAL_DATA = [
    { year: '2015', rate: 64.15 },
    { year: '2016', rate: 67.95 },
    { year: '2017', rate: 63.88 },
    { year: '2018', rate: 69.77 },
    { year: '2019', rate: 71.38 },
    { year: '2020', rate: 73.05 },
    { year: '2021', rate: 74.57 },
    { year: '2022', rate: 82.74 },
    { year: '2023', rate: 83.10 },
    { year: '2024', rate: 83.45 },
    { year: '2025', rate: 84.50 }, // Projected
];

export const ENGINEER_SALARY_DATA = [
    { level: 'Junior', range: '₹4-7 LPA' , value: 7 },
    { level: 'Mid-Level', range: '₹8-20 LPA' , value: 20 },
    { level: 'Senior', range: '> ₹20 LPA' , value: 30 },
];

export const ROADMAP_TIMELINE_DATA = [
  { 
    phase: 'Phase 1: Foundational Enhancement & Community',
    initiatives: [
      { name: 'Integrated Learning Module', q1: true, q2: true, q3: false, q4: false, q5: false, q6: false },
      { name: 'Bifurcated User Experience', q1: true, q2: true, q3: false, q4: false, q5: false, q6: false },
      { name: 'Begin "Nubra Brain" Dev', q1: true, q2: true, q3: false, q4: false, q5: false, q6: false },
      { name: 'Architect "Strategy Studio" Backend', q1: false, q2: true, q3: false, q4: false, q5: false, q6: false },
      { name: 'Technologists Marketing Campaign', q1: false, q2: true, q3: true, q4: false, q5: false, q6: false },
    ]
  },
  {
    phase: 'Phase 2: Advanced Features & New Verticals',
    initiatives: [
      { name: 'Beta Launch "Strategy Studio"', q1: false, q2: false, q3: true, q4: false, q5: false, q6: false },
      { name: 'Launch Crypto Tax Suite', q1: false, q2: false, q3: true, q4: true, q5: false, q6: false },
      { name: 'Deepen "Nubra Brain" Integration', q1: false, q2: false, q3: true, q4: true, q5: false, q6: false },
      { name: 'Finalize "Leaders Program" Arch.', q1: false, q2: false, q3: false, q4: true, q5: false, q6: false },
      { name: 'Onboard SEBI Research Analysts', q1: false, q2: false, q3: false, q4: true, q5: false, q6: false },
    ]
  },
   {
    phase: 'Phase 3: Scaling Ecosystem & Monetization',
    initiatives: [
      { name: 'Public Launch "Strategy Studio"', q1: false, q2: false, q3: false, q4: false, q5: true, q6: false },
      { name: 'Launch "Leaders Program"', q1: false, q2: false, q3: false, q4: false, q5: true, q6: false },
      { name: 'Introduce Subscription Tiers', q1: false, q2: false, q3: false, q4: false, q5: true, q6: true },
      { name: 'Activate Revenue Sharing', q1: false, q2: false, q3: false, q4: false, q5: false, q6: true },
      { name: 'Explore Global Investing', q1: false, q2: false, q3: false, q4: false, q5: false, q6: true },
    ]
  }
];

export const WORKS_CITED_DATA = [
  { id: 1, text: "45% of young Indians prefer stocks as primary investment choice: Survey | Personal Finance, accessed on September 29, 2025.", url: "https://www.business-standard.com/finance/personal-finance/45-of-young-indians-prefer-stocks-as-primary-investment-choice-survey-125022400660_1.html" },
  { id: 2, text: "Young Indians Drive Surge In IPO Investments, Equity Trading, And Mutual Fund Growth, accessed on September 29, 2025.", url: "https://www.entrepreneurialera.com/magazine/retail-rush" },
  { id: 3, text: "Retail derivatives traders continue to bleed, finds Sebi | Stock Market News - Mint, accessed on September 29, 2025.", url: "https://www.livemint.com/market/retail-derivatives-traders-continue-to-bleed-finds-sebi-11751904241540.html" },
  { id: 4, text: "Could SEBI's potential clampdown on weekly contracts disrupt India's derivatives market?, accessed on September 29, 2025.", url: "https://m.economictimes.com/markets/stocks/news/could-sebis-potential-clampdown-on-weekly-contracts-disrupt-indias-derivatives-market/articleshow/124138696.cms" },
  { id: 5, text: "What India Thinks: Crypto Regulation, Taxation & Investment Trends 2025 - Mudrex Learn, accessed on September 29, 2025.", url: "https://mudrex.com/learn/crypto-investment-trends-2025/" },
  { id: 6, text: "(PDF) Factors that Influence the Financial Literacy among Engineering Students, accessed on September 29, 2025.", url: "https://www.researchgate.net/publication/342226446_Factors_that_Influence_the_Financial_Literacy_among_Engineering_Students" },
  { id: 7, text: "Software Engineer Salary in India 2025: Freshers & Experienced - GeeksforGeeks, accessed on September 29, 2025.", url: "https://www.geeksforgeeks.org/blogs/software-engineer-salary/" },
  { id: 8, text: "Software Engineer Salaries 2025 in India, Average salary ₹31 lakhs - 6figr.com, accessed on September 29, 2025.", url: "https://6figr.com/in/salary/software-engineer--t" },
  { id: 9, text: "A Brief Summary of 2025 Market Trends and How Retail Traders Can Take Advantage of Them - ICFM, accessed on September 29, 2025.", url: "https://www.icfmindia.com/blog/a-brief-summary-of-2025-market-trends-and-how-retail-traders-can-take-advantage-of-them" },
  { id: 10, text: "India retains top spot in global 'crypto' adoption - CoinGeek, accessed on September 29, 2025.", url: "https://coingeek.com/india-retains-top-spot-in-global-crypto-adoption/" },
  { id: 11, text: "Cryptocurrency Regulations in India: A Guide for 2025 - KYC Hub, accessed on September 29, 2025.", url: "https://www.kychub.com/blog/cryptocurrency-regulations-in-india/" },
  { id: 12, text: "Decoding Indian economy - KPMG International, accessed on September 29, 2025.", url: "https://assets.kpmg.com/content/dam/kpmgsites/in/pdf/2025/05/decoding-indian-economy.pdf" },
  { id: 13, text: "Millennial financing meets Gen Z ways: How India's young are rewriting the money script, accessed on September 29, 2025.", url: "https://m.economictimes.com/opinion/et-commentary/millennial-financing-meets-gen-z-ways-how-indias-young-are-rewriting-the-money-script/articleshow/122032525.cms" },
  { id: 14, text: "Stock market outlook: Investors to track RBI policy and US tariffs; FII flows, rupee weakness to influence trend in holiday-shortened week, accessed on September 29, 2025.", url: "https://timesofindia.indiatimes.com/business/india-business/stock-market-outlook-investors-to-track-rbi-policy-and-us-tariffs-fii-flows-rupee-weakness-to-influence-trend-in-holiday-shortened-week/articleshow/124194763.cms" },
  { id: 15, text: "Groww Factsheet July 2025 - Growwmf, accessed on September 29, 2025.", url: "https://assets-netstorage.growwmf.in/compliance_docs/Downloads/Fact%20Sheet/2025%20-%202026/Monthly%20Factsheet%20-%20July%202025.pdf" },
  { id: 16, text: "Young Indians keen on global investments need to weigh their options - Appreciate, accessed on September 29, 2025.", url: "https://appreciatewealth.com/blog/young-indians-keen-on-global-investments-need-to-weigh-their-options" },
  { id: 17, text: "www.pstechglobal.com, accessed on September 29, 2025.", url: "https://www.pstechglobal.com/blog/software-engineer-salary-in-india-37#:~:text=The%20average%20software%20engineer%20salary,command%20%E2%82%B912%2D18%20lakhs." },
  { id: 18, text: "Average Software Engineer Salary in India - Payscale, accessed on September 29, 2025.", url: "https://www.payscale.com/research/IN/Job=Software_Engineer/Salary" },
  { id: 19, text: "Software Engineer Salaries in India: Insider's Guide [2025] - Simplilearn.com, accessed on September 29, 2025.", url: "https://www.simplilearn.com/software-engineer-salary-article" },
  { id: 20, text: "A STUDY ON FINANCIAL LITERACY AMONG STUDENTS IN GOPALAN COLLEGE OF COMMERCE - IJRAR, accessed on September 29, 2025.", url: "https://www.ijrar.org/papers/IJRAR1CYP010.pdf" },
  { id: 21, text: "From Director's Desk Dear Reader, In today's world, financial knowledge is very important, as an increasing number of financ - NISM, accessed on September 29, 2025.", url: "https://www.nism.ac.in/wp-content/uploads/2024/07/Newsletter-July-2024.pdf" },
  { id: 22, text: "Portfolios - Indian Angel Network, accessed on September 29, 2025.", url: "https://www.indianangelnetwork.com/portfolios" },
  { id: 23, text: "Superstar Portfolios: Individual investors - Trendlyne.com, accessed on September 29, 2025.", url: "https://trendlyne.com/portfolio/superstar-shareholders/index/" },
  { id: 24, text: "Top 50 Enterprise Software Startup Investors in India in September 2025 - Shizune.co, accessed on September 29, 2025.", url: "https://shizune.co/investors/enterprise-software-investors-india" },
  { id: 25, text: "What is Kite Connect API? - Support Zerodha, accessed on September 29, 2025.", url: "https://support.zerodha.com/category/trading-and-markets/general-kite/kite-api/articles/what-is-kite-connect-api-and-who-is-it-for" },
  { id: 26, text: "kiteconnect API documentation, accessed on September 29, 2025.", url: "https://kite.trade/docs/pykiteconnect/v4/" },
  { id: 27, text: "Kite Connect APIs: Trading and investment HTTP APIs - Zerodha, accessed on September 29, 2025.", url: "https://zerodha.com/products/api/" },
  { id: 28, text: "How to sign up for Kite connect and get an API key? - Support Zerodha, accessed on September 29, 2025.", url: "https://support.zerodha.com/category/trading-and-markets/general-kite/kite-api/articles/how-do-i-sign-up-for-kite-connect" },
  { id: 29, text: "What's new at Zerodha: March 2025, accessed on September 29, 2025.", url: "https://zerodha.com/z-connect/featured/whats-new-at-zerodha-march-2025" },
  { id: 30, text: "What's new at Zerodha: June 2025, accessed on September 29, 2025.", url: "https://zerodha.com/z-connect/business-updates/whats-new-at-zerodha-june-2025" },
  { id: 31, text: "What's new on Zerodha Capital, accessed on September 29, 2025.", url: "https://zerodha.com/z-connect/business-updates/whats-new-on-zerodha-capital" },
  { id: 32, text: "Latest Updates/Announcements of Our Products - Groww, accessed on September 29, 2025.", url: "https://groww.in/updates" },
  { id: 33, text: "Groww IPO likely in 2025: India's largest retail broker set for billion-dollar issue – 'Must know' investor insights - The Financial Express, accessed on September 29, 2025.", url: "https://www.financialexpress.com/market/ipo-news-groww-ipo-likely-in-2025-indias-largest-retail-broker-set-for-billion-dollar-issue-must-know-investor-insights-3988523/" },
  { id: 34, text: "Upstox in 2025: How It Stacks Up Against the Competition | by Kamss | Medium, accessed on September 29, 2025.", url: "https://medium.com/@kamss/upstox-in-2025-how-it-stacks-up-against-the-competition-4b019a89c66a" },
  { id: 35, text: "Upstox launches new campaign to promote financial fitness in 2025 - afaqs!, accessed on September 29, 2025.", url: "https://www.afaqs.com/news/advertising/upstox-launches-new-campaign-to-promote-financial-fitness-in-2025-8556669" },
  { id: 36, text: "How Upstox's Magical Marketing Strategy Earned It A Spot In IPL 2021? // Unstop, accessed on September 29, 2025.", url: "https://unstop.com/blog/upstox-marketing-strategy" },
  { id: 37, text: "Sebi warns against securities frauds using social media platforms - CAalley.com, accessed on September 29, 2025.", url: "https://caalley.com/news-updates/indian-news/sebi-warns-against-securities-frauds-using-social-media-platforms" },
  { id: 38, text: "SEBI to shield investors from social media scams with bold new measures, accessed on September 29, 2025.", url: "https://legal.economictimes.indiatimes.com/news/regulators/sebi-unveils-comprehensive-measures-to-combat-social-media-scams-and-protect-investors/121338245" },
  { id: 39, text: "Economic potential of Generative AI | EY India, accessed on September 29, 2025.", url: "https://www.ey.com/en_in/services/ai/generative-ai-india-report/economic-opportunity-of-gen-ai-india" },
  { id: 40, text: "Top 25 Generative AI Finance Use Cases & Case Studies - Research AIMultiple, accessed on September 29, 2025.", url: "https://research.aimultiple.com/generative-ai-finance/" },
  { id: 41, text: "Opportunities and Challenges of Generative-AI in Finance - arXiv, accessed on September 29, 2025.", url: "https://arxiv.org/pdf/2410.15653" },
  { id: 42, text: "Generative Artificial Intelligence in Finance: Risk Considerations - IMF eLibrary, accessed on September 29, 2025.", url: "https://www.elibrary.imf.org/downloadpdf/view/journals/063/2023/006/article-A001-en.pdf" },
  { id: 43, text: "Generative-AI in Finance : Opportunities and Challenges * These authors contributed equally. - arXiv, accessed on September 29, 2025.", url: "https://arxiv.org/html/2410.15653v3" },
  { id: 44, text: "Using AI to Analyze Indian Stocks | Step by Step Guide for Claude, ChatGPT, ManusAI and NotebookLM - YouTube, accessed on September 29, 2025.", url: "https://www.youtube.com/watch?v=vFCcJo83JH4" },
  { id: 45, text: "Algorithmic Trading and Retail Investors: Rethinking SEBI's Regulatory Framework - IRCCL, accessed on September 29, 2025.", url: "https://www.irccl.in/post/algorithmic-trading-and-retail-investors-rethinking-sebi-s-regulatory-framework" },
  { id: 46, text: "The Future of Algo Trading in India: SEBI's 2025 Updates - 5paisa, accessed on September 29, 2025.", url: "https://www.5paisa.com/blog/the-future-of-algo-trading-in-india-sebis-2025-updates" },
  { id: 47, text: "SEBI's 6 New Regulatory Changes in Algo Trading Explained! - YouTube, accessed on September 29, 2025.", url: "https://www.youtube.com/watch?v=heebuZkc1pk" },
  { id: 48, text: "Explaining the latest SEBI algo trading regulations – Z-Connect by Zerodha, accessed on September 29, 2025.", url: "https://zerodha.com/z-connect/business-updates/explaining-the-latest-sebi-algo-trading-regulations" },
  { id: 49, text: "India Algorithmic Trading Market Size, Forecast 2033 - IMARC Group, accessed on September 29, 2025.", url: "https://www.imarcgroup.com/india-algorithmic-trading-market" },
  { id: 50, text: "No-Code FP&A Software for Strategic Finance Teams | Cube, accessed on September 29, 2025.", url: "https://www.cubesoftware.com/" },
  { id: 51, text: "AI-Powered Low-Code Platform for Apps and Agents | OutSystems, accessed on September 29, 2025.", url: "https://www.outsystems.com/low-code-platform/" },
  { id: 52, text: "Myalgomate - Best Algo Trading Software In India, accessed on September 29, 2025.", url: "https://www.myalgomate.com/" },
  { id: 53, text: "SEBI's New Rules For Finfluencers: Cannot Use Live Stock Prices, Stock Names In Content, accessed on September 29, 2025.", url: "https://www.youtube.com/shorts/SdYkhyUD-Ag" },
  { id: 54, text: "Copy Trading in India's Top Research Houses. – Stratzy, accessed on September 29, 2025.", url: "https://stratzy.in/copy-trading" },
];
