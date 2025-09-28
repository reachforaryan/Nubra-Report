import type { NavItem, ChartData } from './types';

export const SECTIONS: NavItem[] = [
  { id: 'summary', label: 'Executive Summary' },
  { id: 'market', label: 'Market Landscape' },
  { id: 'audience', label: 'Target Audience' },
  { id: 'competition', label: 'Competitive Analysis' },
  { id: 'tech', label: 'Technology Frontier' },
  { id: 'roadmap', label: 'Strategic Roadmap' },
  { id: 'gtm', label: 'Go-to-Market Strategy' },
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
