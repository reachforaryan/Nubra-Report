import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { ROADMAP_TIMELINE_DATA } from '../../constants';

const QuarterCell: React.FC<{ active: boolean; isLast?: boolean }> = ({ active, isLast = false }) => (
  <td className={`text-center p-2 border-t border-b border-brand-border ${isLast ? '' : 'border-r'}`}>
    {active && <div className="w-full h-4 bg-brand-primary rounded"></div>}
  </td>
);

export const StrategicRoadmap: React.FC = () => {
    return (
        <section>
            <SectionTitle title="Strategic Roadmap (2025-2026)" subtitle="An 18-Month Phased Implementation Roadmap" />
            
            <div className="bg-brand-surface border border-brand-border rounded-lg overflow-x-auto">
                <table className="w-full min-w-[800px] border-collapse">
                    <thead className="bg-brand-border/50">
                        <tr>
                            <th className="text-left font-semibold p-3 w-1/3 border-r border-brand-border">Initiative</th>
                            <th colSpan={2} className="text-center font-semibold p-3 border-r border-brand-border">Q1-2 (Months 1-6)</th>
                            <th colSpan={2} className="text-center font-semibold p-3 border-r border-brand-border">Q3-4 (Months 7-12)</th>
                            <th colSpan={2} className="text-center font-semibold p-3">Q5-6 (Months 13-18)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ROADMAP_TIMELINE_DATA.map((phase, phaseIndex) => (
                            <React.Fragment key={phase.phase}>
                                <tr className="bg-brand-border/30">
                                    <td colSpan={7} className="p-2 font-bold text-brand-primary">
                                        {phase.phase}
                                    </td>
                                </tr>
                                {phase.initiatives.map((initiative, initIndex) => (
                                    <tr key={initiative.name} className="hover:bg-brand-border/20">
                                        <td className="p-3 font-medium text-brand-text-primary border-r border-brand-border">{initiative.name}</td>
                                        <QuarterCell active={initiative.q1} />
                                        <QuarterCell active={initiative.q2} isLast={true} />
                                        <QuarterCell active={initiative.q3} />
                                        <QuarterCell active={initiative.q4} isLast={true} />
                                        <QuarterCell active={initiative.q5} />
                                        <QuarterCell active={initiative.q6} />
                                    </tr>
                                ))}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-center text-sm text-brand-text-secondary mt-4">
                Each colored block represents a period of active development, launch, or scaling for the corresponding initiative.
            </p>
        </section>
    );
};
