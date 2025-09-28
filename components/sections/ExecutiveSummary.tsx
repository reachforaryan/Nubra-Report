
import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { StatCard } from '../ui/StatCard';

const PhaseCard: React.FC<{ phase: string; title: string; description: string }> = ({ phase, title, description }) => (
    <Card className="flex-1">
        <h4 className="font-bold text-brand-primary">{phase}</h4>
        <h3 className="text-xl font-semibold mt-1">{title}</h3>
        <p className="text-brand-text-secondary mt-2">{description}</p>
    </Card>
);


export const ExecutiveSummary: React.FC = () => {
    return (
        <section>
            <SectionTitle title="Executive Summary" subtitle="A Strategic Vision for Nubra in 2026" />
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard label="Target Market" value="Indian Software Engineer" description="A high-potential demographic with high disposable income and technical acumen." />
                <StatCard label="Core Problem" value="Sophistication Gap" description="Ubiquitous tools to invest, but scarce knowledge to do so wisely." />
                <StatCard label="Strategic Goal" value="Specialist Platform" description="Focus on advanced analytics, algorithmic strategy-building, and community." />
            </div>
            
            <Card>
                <h3 className="text-2xl font-semibold mb-4">Proposed Three-Phase Strategic Roadmap</h3>
                <div className="flex flex-col md:flex-row gap-6">
                    <PhaseCard 
                        phase="Phase 1" 
                        title="Foundational Enhancement" 
                        description="Strengthen the core product with integrated learning, a bifurcated UX, and community building." 
                    />
                    <PhaseCard 
                        phase="Phase 2" 
                        title="Advanced Features & Verticals" 
                        description="Launch key differentiators: a 'Strategy Studio' for algo trading and a 'Crypto Tax & Portfolio Intelligence' suite." 
                    />
                    <PhaseCard 
                        phase="Phase 3" 
                        title="Ecosystem Scaling & Monetization" 
                        description="Public launch of the Strategy Studio and a compliant 'Leaders Program' to unlock new revenue streams." 
                    />
                </div>
            </Card>
        </section>
    );
};
