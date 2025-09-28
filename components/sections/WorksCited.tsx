import React from 'react';
import { Card, SectionTitle } from '../ui/Card';
import { WORKS_CITED_DATA } from '../../constants';

export const WorksCited: React.FC = () => {
  return (
    <section>
      <SectionTitle title="Works Cited" subtitle="All sources referenced in the strategic document." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WORKS_CITED_DATA.map((citation) => (
          <Card key={citation.id} className="flex flex-col">
            <p className="text-brand-text-secondary flex-grow">
              <span className="font-bold text-brand-text-primary">{citation.id}.</span> {citation.text}
            </p>
            <a
              href={citation.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-primary hover:underline mt-3 inline-block text-sm break-all"
            >
              View Source
            </a>
          </Card>
        ))}
      </div>
    </section>
  );
};
