
import React from 'react';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, description, icon }) => {
  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-brand-text-secondary uppercase">{label}</h3>
            {icon}
        </div>
        <p className="text-4xl font-bold text-brand-primary mt-2">{value}</p>
      </div>
      {description && <p className="text-sm text-brand-text-secondary mt-4">{description}</p>}
    </Card>
  );
};
