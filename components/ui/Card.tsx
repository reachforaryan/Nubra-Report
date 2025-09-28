
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-brand-surface border border-brand-border rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
};

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => (
    <div className="mb-8">
        <h2 className="text-3xl font-bold text-brand-text-primary">{title}</h2>
        {subtitle && <p className="mt-2 text-lg text-brand-text-secondary">{subtitle}</p>}
    </div>
);
