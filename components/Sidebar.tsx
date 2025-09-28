import React from 'react';
import type { Section } from '../types';
import { SECTIONS } from '../constants';

interface SidebarProps {
  activeSection: Section;
  onNavClick: (sectionId: Section) => void;
}

const NavIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavClick }) => {
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-brand-surface border-r border-brand-border p-5 flex flex-col">
      <div>
        <div className="flex items-center mb-10">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center font-bold text-brand-bg text-xl mr-3">N</div>
          <h1 className="text-xl font-bold text-brand-text-primary">Nubra Roadmap</h1>
        </div>
        <nav>
          <ul>
            {SECTIONS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onNavClick(item.id)}
                  className={`w-full text-left flex items-center px-3 py-2 my-1 rounded-md transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-brand-secondary text-white font-semibold'
                      : 'text-brand-text-secondary hover:bg-brand-border hover:text-brand-text-primary'
                  }`}
                >
                  <NavIcon />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-auto">
        <div className="border-t border-brand-border pt-4 text-xs text-brand-text-secondary">
          <p className="font-semibold text-sm text-brand-text-primary">Aryan Singh</p>
          <p>Reg No: 22BCE3381</p>
          <p>Email: reachforaryan@gmail.com</p>
          <p>Vellore Institute of Technology, Vellore</p>
        </div>
      </div>
    </aside>
  );
};