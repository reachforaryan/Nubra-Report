import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { Chart } from '../ui/Chart';
import { StatCard } from '../ui/StatCard';
import { YOUNG_INVESTOR_PREFERENCE_DATA, GENDER_DISPARITY_DATA, DERIVATIVES_LOSS_DATA, CRYPTO_ADOPTION_MOTIVATION_DATA, USD_INR_HISTORICAL_DATA } from '../../constants';

export const MarketLandscape: React.FC = () => {
  return (
    <section>
      <SectionTitle title="The 2025 Indian Retail Investment Landscape" subtitle="A Market in Transformation" />
      <div className="space-y-8">
        <Card>
          <h3 className="text-2xl font-semibold mb-4">1.1 The "Retail Rush 2.0": Surge in Equity Participation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col justify-center">
              <p className="text-brand-text-secondary">
                India is witnessing a structural change as young investors eschew traditional savings for equities, driven by financial awareness and digital access. This has created a "sophistication gap," presenting an opportunity for platforms that offer integrated, actionable guidance. Over 81% of young Indians have invested in the stock market, accounting for over 60% of IPO applications.
              </p>
            </div>
            <Chart type="pie" data={YOUNG_INVESTOR_PREFERENCE_DATA} title="Primary Investment Choice (Under 35)" />
          </div>
          <div className="mt-6">
             <Chart type="bar" data={GENDER_DISPARITY_DATA} title="Investor Gender Disparity" />
          </div>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <h3 className="text-2xl font-semibold mb-4">1.2 The Derivatives Dilemma</h3>
            <p className="text-brand-text-secondary mb-4">
              An explosive surge in retail derivatives trading, mostly speculative, has led to alarming losses and attracted regulatory scrutiny. This creates a vacuum for structured, risk-managed products.
            </p>
            <div className="mb-4">
                <StatCard label="Average Loss Per Trader" value="₹1.10 Lakh" description="In FY25, a significant increase from the previous year." />
            </div>
            <Chart type="bar" data={DERIVATIVES_LOSS_DATA} title="Retail F&O Trader Outcomes" />
          </Card>
          <Card>
            <h3 className="text-2xl font-semibold mb-4">1.3 The Crypto Conundrum</h3>
            <p className="text-brand-text-secondary mb-4">
              Despite high adoption, India's crypto market faces a punitive 30% tax regime and regulatory ambiguity. This creates a powerful, unmet need for specialized portfolio and tax management tools.
            </p>
            <Chart type="bar" data={CRYPTO_ADOPTION_MOTIVATION_DATA} title="Crypto Investor Motivation" />
          </Card>
        </div>

        <Card>
            <h3 className="text-2xl font-semibold mb-4">1.4 Macro-Economic Headwinds and Tailwinds</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className='flex flex-col justify-center space-y-4'>
                    <p className="text-brand-text-secondary">
                        Investment decisions will be heavily influenced by domestic and global factors. While robust GDP growth provides a positive backdrop, inflation and volatility make effective diversification more critical than ever. The continued weakness of the INR against the USD provides a natural boost for investors holding US-denominated assets.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatCard label="Projected GDP Growth (FY26)" value="6.3%" />
                        <StatCard label="Persistent Inflation" value="5.3-6.0%" />
                    </div>
                </div>
                <Chart type="line" data={USD_INR_HISTORICAL_DATA} title="Historical USD/INR Exchange Rate (INR Depreciation)" />
            </div>
        </Card>
      </div>
    </section>
  );
};
