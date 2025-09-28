import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { StatCard } from '../ui/StatCard';
import { ENGINEER_SALARY_DATA } from '../../constants';
// FIX: Import chart components from recharts and remove dummy components
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const AudienceCard: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
    <Card className="flex-1">
        <h4 className="text-xl font-bold text-brand-primary">{title}</h4>
        <h5 className="font-semibold text-brand-text-primary mb-3">{subtitle}</h5>
        <div className="text-brand-text-secondary space-y-2">{children}</div>
    </Card>
);

const FeaturePill: React.FC<{ text: string }> = ({ text }) => (
    <span className="inline-block bg-brand-border text-brand-text-primary text-sm font-medium mr-2 mb-2 px-3 py-1 rounded-full">{text}</span>
);

const SalaryBarChart: React.FC = () => {
    return (
      <div className="bg-brand-surface border border-brand-border rounded-lg p-4 h-80 flex flex-col">
          <h4 className="font-semibold text-brand-text-primary mb-4 text-center">Salary Distribution by Experience (Upper Range, in Lakhs)</h4>
          <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ENGINEER_SALARY_DATA} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                  <XAxis type="number" stroke="#8B949E" fontSize={12} tickFormatter={(value) => `₹${value}L`} />
                  <YAxis type="category" dataKey="level" stroke="#8B949E" fontSize={12} width={60} />
                   <Tooltip
                    cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                    contentStyle={{
                        backgroundColor: '#161B22',
                        borderColor: '#30363D',
                        borderRadius: '0.5rem',
                    }}
                    formatter={(value, name, props) => [`${props.payload.range}`, 'Range']}
                />
                  <Bar dataKey="value" fill="#58A6FF" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
          </ResponsiveContainer>
      </div>
    );
};

export const TargetAudience: React.FC = () => {
    return (
        <section>
            <SectionTitle title="Decoding the Target Audience" subtitle="The Young, Tech-Savvy Indian Investor" />
            <div className="mb-8">
                <h3 className="text-2xl font-semibold mb-4">2.1 Generational Divide: Millennials vs. Gen Z</h3>
                <div className="flex flex-col md:flex-row gap-6">
                    <AudienceCard title="Millennials" subtitle="(Born 1981-1996)">
                        <p>More cautious and stability-focused. Prefer structured, long-term instruments.</p>
                        <p><strong>Needs:</strong> Goal-based SIP planners, retirement calculators, portfolio simulation tools.</p>
                        <p><strong>Proposed UX:</strong> "Planner/Builder" mode.</p>
                    </AudienceCard>
                    <AudienceCard title="Gen Z" subtitle="(Born 1997-2012)">
                        <p>Dynamic and immediate view of money. Inclined to take calculated risks for faster returns.</p>
                        <p><strong>Needs:</strong> Thematic stock baskets, short-form video content, gamified experiences.</p>
                        <p><strong>Proposed UX:</strong> "Trader/Explorer" mode.</p>
                    </AudienceCard>
                </div>
                 <p className="text-sm text-center mt-4 text-brand-text-secondary">Both generations face a shared challenge: a tight financial bandwidth, with the percentage of young Indians able to save declining from 60% in 2024 to 50% in 2025.</p>
            </div>
            
            <Card className="mb-8">
                <h3 className="text-2xl font-semibold mb-4">2.2 The Unmet Need for Actionable Guidance</h3>
                <p className="text-brand-text-secondary mb-6">
                    Lack of knowledge is a primary barrier to market entry. Education should not be a peripheral feature but a core, integrated part of the investment workflow, creating a "Learn-See-Do" loop for users.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard label="Demand for Education" value="78.5%" description="of respondents are eager to enhance their stock market understanding." />
                    <StatCard label="Barrier to Entry" value="41%" description="of non-investors would start immediately if they received free initial guidance." />
                    <StatCard label="Desire for Safe Learning" value="49.6%" description="of first-time investors want to practice with virtual money before committing real capital." />
                </div>
            </Card>

            <Card>
                 <h3 className="text-2xl font-semibold mb-2">2.3 Spotlight on the High-Potential Segment</h3>
                 <h4 className="text-xl font-bold text-brand-primary mb-4">The Indian Software Engineer</h4>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                     <div>
                        <p className="text-brand-text-secondary mb-4">
                            This "prosumer" segment is uniquely positioned to be Nubra's most valuable user base. Their combination of high income, technical skills, and a higher-than-average financial literacy rate (63.2% accuracy) makes them ideal early adopters. Nubra should strategically position itself as "The Investment Platform for Technologists."
                        </p>
                         <div>
                            <FeaturePill text="API-First Strategy" />
                            <FeaturePill text="Low-Code/No-Code Algo Builder" />
                            <FeaturePill text="Curated Technical Content" />
                            <FeaturePill text="Developer-Focused Community" />
                         </div>
                     </div>
                     <SalaryBarChart />
                 </div>
            </Card>
        </section>
    );
};