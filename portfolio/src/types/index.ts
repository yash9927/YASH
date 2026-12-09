export type IconName =
  'Code2' | 'Gauge' | 'Layers3' | 'LayoutTemplate' | 'MonitorSmartphone' | 'ScanSearch';
export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  context: string;
  work: string;
  contribution: string;
  status: string;
  tech: string[];
  accent: string;
  foreground: string;
  visual: string;
  responsibilities: string[];
  approach: string[];
  highlights: string[];
}
