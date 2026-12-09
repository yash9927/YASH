export interface MarketingKPI {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'number' | 'currency' | 'percentage' | 'compact';
}

export interface MarketingTimeSeriesData {
  date: string;
  leads: number;
  qualified: number;
  conversions: number;
  revenue: number;
  spend: number;
}

export type CampaignStatus = 'Draft' | 'Active' | 'Paused' | 'Completed' | 'Scheduled' | 'Failed';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  type: string;
  channel: string;
  source: string;
  owner: string;
  startDate: string;
  endDate: string;
  budget: number;
  spend: number;
  leads: number;
  qualified: number;
  conversions: number;
  revenue: number;
  cpl: number;
  roi: number;
  status: CampaignStatus;
  progress: number;
}

export interface LeadSource {
  id: string;
  name: string;
  category: string;
  leads: number;
  qualified: number;
  converted: number;
  conversionRate: number;
  cost: number;
  cpl: number;
  revenue: number;
  roi: number;
  status: 'Active' | 'Inactive';
  lastActivity: string;
  color?: string;
}

export interface CampaignActivity {
  id: string;
  campaignId: string;
  type: string;
  description: string;
  timestamp: string;
}

export interface AttributionLead {
  id: string;
  name: string;
  firstSource: string;
  firstCampaign: string;
  lastSource: string;
  lastCampaign: string;
  touchpoints: number;
  dealValue: number;
  revenueAttributed: number;
  model: string;
}

export interface MarketingInsight {
  id: string;
  severity: 'info' | 'success' | 'warning' | 'danger';
  description: string;
  metric?: string;
  actionText?: string;
}
