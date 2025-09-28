import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { StatCard } from '../ui/StatCard';

const InitiativeList: React.FC<{ items: string[] }> = ({ items }) => (
    <ul className="list-disc list-inside space-y-2 text-brand-text-secondary">
        {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
);

const MetricCard: React.FC<{ title: string; metrics: { name: string; description: string }[] }> = ({ title, metrics }) => (
    <Card>
        <h4 className="font-semibold text-lg text-brand-primary mb-3">{title}</h4>
        <div className="space-y-2">
            {metrics.map(metric => (
                <div key={metric.name}>
                    <p className="font-semibold text-brand-text-primary">{metric.name}</p>
                    <p className="text-sm text-brand-text-secondary">{metric.description}</p>
                </div>
            ))}
        </div>
    </Card>
);

export const GTMStrategy: React.FC = () => {
    return (
        <section>
            <SectionTitle title="Go-to-Market Strategy" subtitle="A 1-Year Plan to Onboard India's Engineers into the Trading World" />

            <Card className="mb-12">
                <h3 className="text-2xl font-semibold mb-4">Market Sizing Analysis: The Technologist Segment</h3>
                <p className="text-brand-text-secondary mb-6">
                    Our target segment, the Indian software engineer, represents a substantial and growing market. They possess the ideal characteristics for early adoption of a sophisticated trading platform: high disposable income, a data-driven mindset, and an inherent interest in technology-led solutions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard label="Total Addressable Market (TAM)" value="~4.5M" description="Total software developers in India. (Source: Industry Reports, 2025)" />
                    <StatCard label="Serviceable Addressable Market (SAM)" value="~2.7M" description="Engineers with sufficient disposable income and interest in investing (Est. 60% of TAM)." />
                    <StatCard label="Serviceable Obtainable Market (SOM)" value="135k Users" description="Year 1 target, representing a 5% share of the SAM, focusing on hyper-growth." />
                </div>
            </Card>

            <div className="mb-12">
                <h3 className="text-2xl font-semibold mb-4">1-Year Phased Go-to-Market Plan</h3>
                <div className="relative border-l-2 border-brand-border pl-8 space-y-12">
                    {/* Q1 */}
                    <div className="relative">
                        <div className="absolute -left-[38px] top-1 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-bg"></div>
                        <h4 className="text-xl font-bold text-brand-primary">Q1: Foundation & Seeding (Awareness)</h4>
                        <Card className="mt-2">
                            <InitiativeList items={[
                                "Launch 'The Investment Platform for Technologists' campaign on LinkedIn, GitHub, and niche tech forums (e.g., HackerNews).",
                                "Establish the Developer-Focused Community (Blog/Discourse) with content on quantitative analysis and market data APIs.",
                                "Forge partnerships with engineering college alumni networks for webinars and workshops.",
                                "Beta launch the API to a select group of developers to seed the community and gather early feedback."
                            ]} />
                        </Card>
                    </div>
                     {/* Q2 */}
                    <div className="relative">
                        <div className="absolute -left-[38px] top-1 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-bg"></div>
                        <h4 className="text-xl font-bold text-brand-primary">Q2: Activation & Engagement (Product-Led Growth)</h4>
                        <Card className="mt-2">
                            <InitiativeList items={[
                                "Promote the 'Integrated Learning & Investing' module with its paper trading feature to drive risk-free engagement.",
                                "Host a 'Code Your First Trading Bot' competition using the beta API to showcase its power and simplicity.",
                                "Gather and feature testimonials from early adopters on the blog and social channels.",
                                "Run targeted ad campaigns on tech publications highlighting unique features like the backtesting engine."
                            ]} />
                        </Card>
                    </div>
                     {/* Q3 */}
                    <div className="relative">
                        <div className="absolute -left-[38px] top-1 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-bg"></div>
                        <h4 className="text-xl font-bold text-brand-primary">Q3: Differentiation & Early Adoption (Conversion)</h4>
                        <Card className="mt-2">
                            <InitiativeList items={[
                                "Launch the closed beta of the 'Strategy Studio' to the engaged community members, creating an exclusive feel.",
                                "Execute content marketing around the 'Crypto Tax Intelligence' suite, solving a critical, unaddressed pain point.",
                                "Begin onboarding the first cohort of SEBI RAs and create teaser content for the 'Leaders Program'.",
                                "Publish deep-dive case studies of strategies built and backtested on the platform."
                            ]} />
                        </Card>
                    </div>
                     {/* Q4 */}
                    <div className="relative">
                        <div className="absolute -left-[38px] top-1 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-bg"></div>
                        <h4 className="text-xl font-bold text-brand-primary">Q4: Scaling & Monetization (Growth)</h4>
                        <Card className="mt-2">
                            <InitiativeList items={[
                                "Public launch of the 'Strategy Studio' accompanied by a significant PR push in tech and finance media.",
                                "Introduce a tech-focused referral program with compelling rewards (e.g., API credits, premium feature access).",
                                "Roll out the tiered subscription model to convert highly engaged users from the free tier.",
                                "Officially launch the 'Leaders Program' to the wider user base as a premium offering."
                            ]} />
                        </Card>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <Card>
                    <h3 className="text-2xl font-semibold mb-4">Analyzing Plan Outcomes</h3>
                    <p className="text-brand-text-secondary mb-4">
                        Success will be measured through a hybrid approach, combining quantitative data with qualitative user feedback. This ensures we track not only our growth but also the health and satisfaction of our niche community.
                    </p>
                    <InitiativeList items={[
                        "**Quantitative Analysis:** A real-time dashboard tracking the full user funnel from awareness to revenue. A/B testing will be used to optimize marketing campaigns and onboarding flows.",
                        "**Qualitative Feedback:** Bi-weekly user surveys, 1-on-1 interviews with power users, and continuous sentiment analysis of our community forums to guide product refinements."
                    ]} />
                </Card>
                <Card>
                    <h3 className="text-2xl font-semibold mb-4">Key Metrics to Track</h3>
                     <p className="text-brand-text-secondary">
                        These metrics provide a comprehensive view of our GTM strategy's performance across the user journey.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-bold text-brand-primary">Acquisition</p>
                            <ul className="list-disc list-inside">
                                <li>New User Sign-ups</li>
                                <li>Cost Per Acquisition (CPA)</li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-bold text-brand-primary">Activation</p>
                            <ul className="list-disc list-inside">
                                <li>API Key Generation Rate</li>
                                <li>First Paper Trade %</li>
                            </ul>
                        </div>
                         <div>
                            <p className="font-bold text-brand-primary">Engagement</p>
                            <ul className="list-disc list-inside">
                                <li>DAU/MAU Ratio</li>
                                <li>Backtests Run</li>
                            </ul>
                        </div>
                         <div>
                            <p className="font-bold text-brand-primary">Business</p>
                            <ul className="list-disc list-inside">
                                <li>Conversion Rate (Free/Premium)</li>
                                <li>Monthly Recurring Revenue (MRR)</li>
                            </ul>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
};
