import React from 'react';
import { Card, SectionTitle } from '../ui/Card';

const InitiativeList: React.FC<{ items: string[] }> = ({ items }) => (
    <ul className="list-disc list-inside space-y-2 text-sm text-brand-text-secondary">
        {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
);

export const TechFrontier: React.FC = () => {
    return (
        <section>
            <SectionTitle title="The Technology Frontier" subtitle="Emerging Opportunities for Nubra" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex flex-col">
                    <h3 className="text-xl font-semibold text-brand-text-primary">4.1 Generative AI in Finance</h3>
                    <p className="text-brand-text-secondary mt-2 flex-grow">Move beyond simple chatbots to genuine value creation. Synthesize complex data, generate insights, and formulate strategies. GenAI is projected to add $66-80 billion to India's financial sector GVA by 2030.</p>
                     <div className="mt-4 pt-4 border-t border-brand-border">
                        <p className="font-semibold text-brand-primary">Initiative: Develop 'Nubra Brain'</p>
                        <p className="text-sm text-brand-text-secondary mt-2">A Personal AI Research Analyst that can answer complex, multi-faceted questions like:</p>
                        <ul className="list-disc list-inside text-sm text-brand-text-secondary/80 mt-2 space-y-1 italic">
                            <li>"Compare TCS's operating margin trend over the last eight quarters to that of Infosys."</li>
                            <li>"Find pharma stocks in the Nifty 500 with a P/E below the sector average and consistent revenue growth."</li>
                        </ul>
                    </div>
                </Card>

                <Card className="flex flex-col">
                    <h3 className="text-xl font-semibold text-brand-text-primary">4.2 Democratization of Algorithmic Trading</h3>
                    <p className="text-brand-text-secondary mt-2 flex-grow">Leverage the new SEBI framework that shifts the algo universe to broker-hosted infrastructure. This transforms brokers into gatekeepers of a market projected to grow from $562M in 2024 to over $1.27B by 2033.</p>
                    <div className="mt-4 pt-4 border-t border-brand-border">
                         <p className="font-semibold text-brand-primary">Initiative: Build a 'Strategy Studio'</p>
                        <p className="text-sm text-brand-text-secondary mt-2">A low-code platform for users to:</p>
                        <InitiativeList items={["Build: Use a visual interface to construct complex trading logic.", "Backtest: Rigorously test strategies against historical market data.", "Deploy: Run tested strategies on Nubra's compliant, broker-hosted servers.", "Monetize: Allow vetted RAs to publish strategies for users to subscribe to."]} />
                    </div>
                </Card>

                <Card className="flex flex-col">
                     <h3 className="text-xl font-semibold text-brand-text-primary">4.3 Social Trading 2.0</h3>
                    <p className="text-brand-text-secondary mt-2 flex-grow">Replace the unregulated chaos of 'finfluencers' with a structured, compliant, and trust-based community by ingeniously combining new frameworks for social media conduct and algorithmic trading.</p>
                    <div className="mt-4 pt-4 border-t border-brand-border">
                         <p className="font-semibold text-brand-primary">Initiative: Launch a 'Leaders Program'</p>
                        <p className="text-sm text-brand-text-secondary mt-2">A marketplace of verified, exchange-approved trading algorithms from SEBI-registered Research Analysts that users can subscribe to and automatically replicate in their own accounts.</p>
                    </div>
                </Card>
            </div>
        </section>
    );
};