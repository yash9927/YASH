import type { KPI, TimeSeriesDataPoint, LeadSourceData, PipelineStageData, TeamPerformanceData, AIInsight, SavedReport } from './types';

export const mockKpis: KPI[] = [
  { id: 'kpi_1', label: 'Total Leads', value: 1240, previousValue: 1100, format: 'compact' },
  { id: 'kpi_2', label: 'Qualified Leads', value: 450, previousValue: 410, format: 'compact' },
  { id: 'kpi_3', label: 'New Deals', value: 124, previousValue: 98, format: 'number' },
  { id: 'kpi_4', label: 'Won Deals', value: 42, previousValue: 35, format: 'number' },
  { id: 'kpi_5', label: 'Pipeline Value', value: 12400000, previousValue: 9800000, format: 'currency' },
  { id: 'kpi_6', label: 'Revenue', value: 2800000, previousValue: 2400000, format: 'currency' },
  { id: 'kpi_7', label: 'Conversion Rate', value: 18.4, previousValue: 16.2, format: 'percentage' },
  { id: 'kpi_8', label: 'Avg Deal Size', value: 845000, previousValue: 810000, format: 'currency' },
];

// Generate 30 days of mock sales data
export const mockSalesData: TimeSeriesDataPoint[] = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    revenue: Math.floor(Math.random() * 50000) + 10000,
    dealsWon: Math.floor(Math.random() * 5) + 1,
    pipelineValue: Math.floor(Math.random() * 200000) + 500000,
  };
});

export const mockLeadSources: LeadSourceData[] = [
  { source: 'Website', value: 450, color: '#8b5cf6' }, // primary
  { source: 'Google Ads', value: 320, color: '#a78bfa' }, // primary-hover
  { source: 'Referral', value: 210, color: '#c4b5fd' },
  { source: 'Meta Ads', value: 150, color: '#ddd6fe' },
  { source: 'Property Portals', value: 110, color: '#ede9fe' },
];

export const mockPipelineData: PipelineStageData[] = [
  { stage: 'New', leadCount: 450, dealCount: 0, value: 0, conversionRate: 85, avgDays: 1 },
  { stage: 'Contacted', leadCount: 382, dealCount: 0, value: 0, conversionRate: 70, avgDays: 2 },
  { stage: 'Qualified', leadCount: 267, dealCount: 120, value: 15000000, conversionRate: 60, avgDays: 4 },
  { stage: 'Viewing', leadCount: 160, dealCount: 85, value: 11500000, conversionRate: 50, avgDays: 7 },
  { stage: 'Proposal', leadCount: 80, dealCount: 42, value: 5800000, conversionRate: 75, avgDays: 5 },
  { stage: 'Negotiation', leadCount: 60, dealCount: 31, value: 4200000, conversionRate: 80, avgDays: 14 },
  { stage: 'Won', leadCount: 48, dealCount: 25, value: 3400000, conversionRate: 100, avgDays: 0 },
];

export const mockTeamPerformance: TeamPerformanceData[] = [
  { id: 't_1', name: 'Jane Doe', leads: 245, qualified: 112, deals: 45, won: 18, revenue: 2450000, conversionRate: 16.0, responseTimeMin: 12, activityScore: 94 },
  { id: 't_2', name: 'John Smith', leads: 198, qualified: 85, deals: 32, won: 12, revenue: 1680000, conversionRate: 14.1, responseTimeMin: 28, activityScore: 82 },
  { id: 't_3', name: 'Michael Scott', leads: 156, qualified: 64, deals: 28, won: 9, revenue: 1120000, conversionRate: 14.0, responseTimeMin: 45, activityScore: 76 },
  { id: 't_4', name: 'Pam Beesly', leads: 210, qualified: 98, deals: 41, won: 15, revenue: 2100000, conversionRate: 15.3, responseTimeMin: 18, activityScore: 89 },
];

export const mockInsights: AIInsight[] = [
  { id: 'i_1', severity: 'success', title: 'Conversion Increase', description: 'Lead conversion increased 18% compared with the previous period.', metric: '+18%' },
  { id: 'i_2', severity: 'info', title: 'Top Source', description: 'Website leads have the highest conversion rate this month.', actionText: 'View Details' },
  { id: 'i_3', severity: 'warning', title: 'Follow-ups Needed', description: '12 high-value leads have not received a follow-up in 24 hours.', actionText: 'View Leads' },
];

export const mockSavedReports: SavedReport[] = [
  { id: 'rep_1', name: 'Q3 Sales Performance', description: 'Overview of revenue and deals won in Q3.', category: 'Sales', owner: 'Jane Doe', lastUpdated: new Date().toISOString(), createdAt: new Date(Date.now() - 864000000).toISOString(), visibility: 'Team', isScheduled: true, isFavorite: true, dataSource: 'Revenue', chartType: 'Area', columns: ['Date', 'Revenue', 'Deals Won'] },
  { id: 'rep_2', name: 'Lead Source ROI', description: 'Conversion rates by lead source.', category: 'Marketing', owner: 'Marketing Team', lastUpdated: new Date(Date.now() - 3600000).toISOString(), createdAt: new Date(Date.now() - 1728000000).toISOString(), visibility: 'Organization', isScheduled: false, isFavorite: false, dataSource: 'Leads', chartType: 'Donut', columns: ['Source', 'Lead Count', 'Conversion Rate'] },
  { id: 'rep_3', name: 'Agent Activity Last 7 Days', description: 'Call, email, and meeting volume per agent.', category: 'Performance', owner: 'John Smith', lastUpdated: new Date(Date.now() - 7200000).toISOString(), createdAt: new Date(Date.now() - 432000000).toISOString(), visibility: 'Private', isScheduled: true, isFavorite: true, dataSource: 'Activities', chartType: 'Bar', columns: ['Agent', 'Calls', 'Emails', 'Meetings'] },
];
