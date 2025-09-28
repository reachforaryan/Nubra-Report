export type Section = 'summary' | 'market' | 'audience' | 'competition' | 'tech' | 'roadmap' | 'gtm' | 'cited';

export interface NavItem {
  id: Section;
  label: string;
}

export interface ChartData {
  name: string;
  value: number;
}

// FIX: Add missing Message type for the chat component
export interface Message {
  role: 'user' | 'model';
  content: string;
}
