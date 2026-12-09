import type { MarketingKPI, MarketingTimeSeriesData, Campaign, LeadSource, MarketingInsight, AttributionLead } from './types';

export const mockMarketingKpis: MarketingKPI[] = [
  { id: 'mkpi_1', label: 'Total Leads', value: 3450, previousValue: 3100, format: 'compact' },
  { id: 'mkpi_2', label: 'Marketing Leads', value: 2890, previousValue: 2400, format: 'compact' },
  { id: 'mkpi_3', label: 'Qualified Leads', value: 850, previousValue: 720, format: 'compact' },
  { id: 'mkpi_4', label: 'Conversion Rate', value: 12.5, previousValue: 11.2, format: 'percentage' },
  { id: 'mkpi_5', label: 'Campaign Spend', value: 450000, previousValue: 420000, format: 'currency' },
  { id: 'mkpi_6', label: 'Revenue Generated', value: 5800000, previousValue: 4900000, format: 'currency' },
  { id: 'mkpi_7', label: 'Cost Per Lead', value: 130, previousValue: 135, format: 'currency' },
  { id: 'mkpi_8', label: 'ROI', value: 1188, previousValue: 1066, format: 'percentage' },
];

export const mockMarketingTimeSeries: MarketingTimeSeriesData[] = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    leads: Math.floor(Math.random() * 50) + 20,
    qualified: Math.floor(Math.random() * 15) + 5,
    conversions: Math.floor(Math.random() * 5) + 1,
    revenue: Math.floor(Math.random() * 200000) + 50000,
    spend: Math.floor(Math.random() * 15000) + 5000,
  };
});

export const mockLeadSources: LeadSource[] = [
  { id: 'ls_1', name: 'Website', category: 'Organic', leads: 1200, qualified: 350, converted: 85, conversionRate: 7.08, cost: 50000, cpl: 41, revenue: 2100000, roi: 4100, status: 'Active', lastActivity: new Date().toISOString(), color: '#8b5cf6' },
  { id: 'ls_2', name: 'Google Ads', category: 'Paid Search', leads: 950, qualified: 220, converted: 55, conversionRate: 5.78, cost: 200000, cpl: 210, revenue: 1650000, roi: 725, status: 'Active', lastActivity: new Date().toISOString(), color: '#3b82f6' },
  { id: 'ls_3', name: 'Meta Ads', category: 'Social Ads', leads: 820, qualified: 180, converted: 40, conversionRate: 4.87, cost: 120000, cpl: 146, revenue: 1200000, roi: 900, status: 'Active', lastActivity: new Date().toISOString(), color: '#06b6d4' },
  { id: 'ls_4', name: 'Referral', category: 'Network', leads: 150, qualified: 95, converted: 45, conversionRate: 30.0, cost: 10000, cpl: 66, revenue: 1400000, roi: 13900, status: 'Active', lastActivity: new Date().toISOString(), color: '#10b981' },
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'cmp_1',
    name: 'Summer Luxury Villas',
    description: 'Promoting new luxury villas in the south district.',
    type: 'Property Promotion',
    channel: 'Meta Ads',
    source: 'Facebook',
    owner: 'Jane Marketing',
    startDate: '2026-06-01',
    endDate: '2026-08-31',
    budget: 50000,
    spend: 35000,
    leads: 420,
    qualified: 85,
    conversions: 12,
    revenue: 1250000,
    cpl: 83,
    roi: 3471,
    status: 'Active',
    progress: 70
  },
  {
    id: 'cmp_2',
    name: 'First Time Buyers Q3',
    description: 'Search campaign targeting first time home buyers.',
    type: 'Lead Generation',
    channel: 'Google Ads',
    source: 'Google Search',
    owner: 'John Growth',
    startDate: '2026-07-01',
    endDate: '2026-09-30',
    budget: 100000,
    spend: 45000,
    leads: 310,
    qualified: 60,
    conversions: 8,
    revenue: 650000,
    cpl: 145,
    roi: 1344,
    status: 'Active',
    progress: 45
  },
  {
    id: 'cmp_3',
    name: 'Investor Newsletter',
    description: 'Monthly email blast to past investors.',
    type: 'Email Campaign',
    channel: 'Email',
    source: 'Internal List',
    owner: 'Sarah Comms',
    startDate: '2026-08-01',
    endDate: '2026-08-05',
    budget: 500,
    spend: 500,
    leads: 45,
    qualified: 30,
    conversions: 5,
    revenue: 850000,
    cpl: 11,
    roi: 169900,
    status: 'Completed',
    progress: 100
  }
];

export const mockMarketingInsights: MarketingInsight[] = [
  { id: 'mi_1', severity: 'success', description: 'Referral leads have the highest conversion rate.', metric: '30.0%' },
  { id: 'mi_2', severity: 'info', description: 'Meta Ads generated the highest lead volume this month.' },
  { id: 'mi_3', severity: 'warning', description: 'First Time Buyers Q3 campaign is approaching 50% budget utilization.', actionText: 'Review Budget' }
];

export const mockAttributionLeads: AttributionLead[] = [
  { id: 'al_1', name: 'Robert Chen', firstSource: 'Google Ads', firstCampaign: 'First Time Buyers Q3', lastSource: 'Website', lastCampaign: 'Organic', touchpoints: 4, dealValue: 450000, revenueAttributed: 450000, model: 'Last Touch' },
  { id: 'al_2', name: 'Emily Davis', firstSource: 'Meta Ads', firstCampaign: 'Summer Luxury Villas', lastSource: 'Email', lastCampaign: 'Newsletter Q3', touchpoints: 7, dealValue: 850000, revenueAttributed: 850000, model: 'Last Touch' },
  { id: 'al_3', name: 'Michael Scott', firstSource: 'Referral', firstCampaign: 'Client Referral', lastSource: 'Referral', lastCampaign: 'Client Referral', touchpoints: 2, dealValue: 1200000, revenueAttributed: 1200000, model: 'Last Touch' },
];
