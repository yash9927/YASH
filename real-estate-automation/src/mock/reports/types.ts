export type DateRange = 
  | 'Today' 
  | 'Yesterday' 
  | 'Last 7 Days' 
  | 'Last 30 Days' 
  | 'Last 90 Days' 
  | 'This Month' 
  | 'Last Month' 
  | 'This Quarter' 
  | 'This Year' 
  | 'Custom';

export interface KPI {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'number' | 'currency' | 'percentage' | 'compact';
}

export interface TimeSeriesDataPoint {
  date: string;
  revenue: number;
  dealsWon: number;
  pipelineValue: number;
}

export interface LeadSourceData {
  source: string;
  value: number;
  color?: string;
}

export interface PipelineStageData {
  stage: string;
  leadCount: number;
  dealCount: number;
  value: number;
  conversionRate: number;
  avgDays: number;
}

export interface TeamPerformanceData {
  id: string;
  name: string;
  leads: number;
  qualified: number;
  deals: number;
  won: number;
  revenue: number;
  conversionRate: number;
  responseTimeMin: number;
  activityScore: number;
}

export interface AIInsight {
  id: string;
  severity: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  description: string;
  metric?: string;
  actionText?: string;
}

// Analytics Explorer
export type Dimension = 'Leads' | 'Deals' | 'Revenue' | 'Properties' | 'Activities' | 'Team' | 'Customers' | 'Tasks';
export type ChartType = 'Line' | 'Area' | 'Bar' | 'Column' | 'Pie' | 'Donut' | 'Funnel' | 'Table' | 'KPI';

// Report Builder & Saved Reports
export interface SavedReport {
  id: string;
  name: string;
  description: string;
  category: string;
  owner: string;
  lastUpdated: string;
  createdAt: string;
  visibility: 'Private' | 'Team' | 'Organization';
  isScheduled: boolean;
  isFavorite: boolean;
  // simplified builder state:
  dataSource: Dimension;
  chartType: ChartType;
  columns: string[];
}
