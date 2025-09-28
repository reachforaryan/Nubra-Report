import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { COMPETITIVE_MATRIX_DATA } from '../../constants';

const StatusCell: React.FC<{ status: string }> = ({ status }) => {
    let content;
    switch (status) {
        case '✓': content = <span className="text-green-400 font-bold text-lg">✓</span>; break;
        case '—': content = <span className="text-yellow-400 font-bold text-lg">~</span>; break;
        case '✗': content = <span className="text-red-400 font-bold text-lg">✗</span>; break;
        default: content = status;
    }
    return <td className="px-4 py-3 text-center align-middle">{content}</td>;
};

const CompetitorCard: React.FC<{ name: string; strategy: string; focus: string }> = ({ name, strategy, focus }) => (
    <Card>
        <h4 className="text-xl font-bold text-brand-primary">{name}</h4>
        <p className="font-semibold text-brand-text-primary mt-1">{strategy}</p>
        <p className="text-sm text-brand-text-secondary mt-2">{focus}</p>
    </Card>
);

export const CompetitiveAnalysis: React.FC = () => {
  return (
    <section>
      <SectionTitle title="Competitive Intelligence and Strategic Benchmarking" subtitle="Analyzing the Incumbent Triad" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <CompetitorCard name="Zerodha" strategy="Ecosystem Building" focus="Cathedral for the 'prosumer'. Deep ecosystem (API, advanced orders, LAS) creates high switching costs for active traders." />
            <CompetitorCard name="Groww" strategy="Mass-Market Acquisition" focus="Bazaar for the beginner. Prioritizes simplicity and ease of use to capture the absolute novice and mutual fund investor." />
            <CompetitorCard name="Upstox" strategy="Mainstream Engagement" focus="The middle ground. Aims for a 'trader-centric' but accessible interface, using relatable marketing to capture the broad middle market." />
        </div>
      
        <Card className="mb-8">
            <h3 className="text-2xl font-semibold mb-2">Identifying the Feature Gap</h3>
            <p className="text-brand-text-secondary mb-4">
                While core services are commoditized, analysis reveals three critical feature gaps where Nubra can innovate and leapfrog the competition. These gaps represent Nubra's primary avenues for differentiation.
            </p>
            <ol className="list-decimal list-inside space-y-2 font-semibold text-brand-text-primary">
                <li><span className="font-bold">Deep AI Analytics:</span> Moving beyond basic support chatbots to generative AI that synthesizes complex information and assists in strategy formulation.</li>
                <li><span className="font-bold">Compliant Social/Copy Trading:</span> The regulatory crackdown has created a vacuum for a well-integrated, compliant platform for community-driven investing.</li>
                <li><span className="font-bold">Integrated Strategy Builders:</span> No incumbent offers a truly integrated low-code/no-code environment for building, backtesting, and deploying strategies within the brokerage ecosystem.</li>
            </ol>
        </Card>

        <h3 className="text-2xl font-semibold mb-4 mt-12">Competitive Feature Matrix</h3>
        <div className="bg-brand-surface border border-brand-border rounded-lg overflow-x-auto">
            <table className="w-full text-sm text-left text-brand-text-secondary">
                <thead className="text-xs text-brand-text-primary uppercase bg-brand-border/50">
                    <tr>
                        <th scope="col" className="px-4 py-3">Category</th>
                        <th scope="col" className="px-4 py-3">Feature</th>
                        <th scope="col" className="px-4 py-3 text-center">Nubra</th>
                        <th scope="col" className="px-4 py-3 text-center">Zerodha</th>
                        <th scope="col" className="px-4 py-3 text-center">Groww</th>
                        <th scope="col" className="px-4 py-3 text-center">Upstox</th>
                        <th scope="col" className="px-4 py-3 min-w-[300px]">Strategic Opportunity for Nubra</th>
                    </tr>
                </thead>
                <tbody>
                    {COMPETITIVE_MATRIX_DATA.map((row, index) => (
                        <tr key={index} className="border-b border-brand-border hover:bg-brand-border/30">
                            <td className="px-4 py-3 font-semibold text-brand-text-primary align-middle">{row.category}</td>
                            <td className="px-4 py-3 align-middle">{row.feature}</td>
                            <StatusCell status={row.nubra} />
                            <StatusCell status={row.zerodha} />
                            <StatusCell status={row.groww} />
                            <StatusCell status={row.upstox} />
                            <td className="px-4 py-3 align-middle">{row.opportunity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </section>
  );
};