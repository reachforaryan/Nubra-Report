import React, { useState, useRef, createRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ExecutiveSummary } from './components/sections/ExecutiveSummary';
import { MarketLandscape } from './components/sections/MarketLandscape';
import { TargetAudience } from './components/sections/TargetAudience';
import { CompetitiveAnalysis } from './components/sections/CompetitiveAnalysis';
import { TechFrontier } from './components/sections/TechFrontier';
import { StrategicRoadmap } from './components/sections/StrategicRoadmap';
import { GTMStrategy } from './components/sections/GTMStrategy';
import { WorksCited } from './components/sections/WorksCited';
import type { Section } from './types';
import { SECTIONS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(SECTIONS[0].id);

  const sectionRefs = useRef(SECTIONS.reduce((acc, value) => {
    acc[value.id] = createRef<HTMLDivElement>();
    return acc;
  }, {} as Record<Section, React.RefObject<HTMLDivElement>>));

  const handleNavClick = (sectionId: Section) => {
    setActiveSection(sectionId);
    sectionRefs.current[sectionId].current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="flex min-h-screen font-sans bg-brand-bg text-brand-text-primary">
      <Sidebar activeSection={activeSection} onNavClick={handleNavClick} />
      <div className="flex-1 flex flex-col pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 space-y-16">
          <div ref={sectionRefs.current['summary']}><ExecutiveSummary /></div>
          <div ref={sectionRefs.current['market']}><MarketLandscape /></div>
          <div ref={sectionRefs.current['audience']}><TargetAudience /></div>
          <div ref={sectionRefs.current['competition']}><CompetitiveAnalysis /></div>
          <div ref={sectionRefs.current['tech']}><TechFrontier /></div>
          <div ref={sectionRefs.current['roadmap']}><StrategicRoadmap /></div>
          <div ref={sectionRefs.current['gtm']}><GTMStrategy /></div>
          <div ref={sectionRefs.current['cited']}><WorksCited /></div>
        </main>
      </div>
    </div>
  );
};

export default App;
