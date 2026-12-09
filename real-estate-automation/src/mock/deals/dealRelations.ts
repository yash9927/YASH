import dayjs from 'dayjs';

export interface DealAnalytics {
  revenueByMonth: { month: string; revenue: number; forecast: number }[];
  dealsByStage: { stage: string; count: number; value: number }[];
  winRate: number;
  averageSalesCycle: number; // days
  totalPipelineValue: number;
  activeDealsCount: number;
}

export const mockDealAnalytics: DealAnalytics = {
  revenueByMonth: [
    { month: 'Jan', revenue: 2.1, forecast: 2.5 },
    { month: 'Feb', revenue: 3.4, forecast: 3.0 },
    { month: 'Mar', revenue: 4.2, forecast: 4.5 },
    { month: 'Apr', revenue: 3.8, forecast: 4.0 },
    { month: 'May', revenue: 5.5, forecast: 5.0 },
    { month: 'Jun', revenue: 7.2, forecast: 6.5 },
  ],
  dealsByStage: [
    { stage: 'New', count: 12, value: 4500000 },
    { stage: 'Qualified', count: 8, value: 3200000 },
    { stage: 'Property Visit', count: 15, value: 8500000 },
    { stage: 'Negotiation', count: 5, value: 5200000 },
    { stage: 'Documentation', count: 3, value: 2100000 },
    { stage: 'Payment Pending', count: 2, value: 1800000 },
  ],
  winRate: 68.5,
  averageSalesCycle: 42,
  totalPipelineValue: 25300000,
  activeDealsCount: 45
};

export interface DealTimelineEvent {
  id: string;
  dealId: string;
  type: 'Created' | 'Stage Changed' | 'Meeting Scheduled' | 'Call Logged' | 'Email Sent' | 'Document Uploaded' | 'Task Completed' | 'Won' | 'Lost';
  user: string;
  description: string;
  timestamp: string;
}

export const mockDealTimeline: DealTimelineEvent[] = [
  { id: 't-1', dealId: 'DEAL-001', type: 'Created', user: 'Sarah Jenkins', description: 'Deal created from Referral', timestamp: dayjs().subtract(30, 'day').toISOString() },
  { id: 't-2', dealId: 'DEAL-001', type: 'Call Logged', user: 'Sarah Jenkins', description: 'Discussed initial requirements with Marcus.', timestamp: dayjs().subtract(28, 'day').toISOString() },
  { id: 't-3', dealId: 'DEAL-001', type: 'Stage Changed', user: 'Sarah Jenkins', description: 'Moved to Property Visit', timestamp: dayjs().subtract(20, 'day').toISOString() },
  { id: 't-4', dealId: 'DEAL-001', type: 'Meeting Scheduled', user: 'Sarah Jenkins', description: 'Penthouse walkthrough completed.', timestamp: dayjs().subtract(18, 'day').toISOString() },
  { id: 't-5', dealId: 'DEAL-001', type: 'Stage Changed', user: 'Sarah Jenkins', description: 'Moved to Negotiation', timestamp: dayjs().subtract(5, 'day').toISOString() },
  { id: 't-6', dealId: 'DEAL-001', type: 'Email Sent', user: 'Sarah Jenkins', description: 'Sent revised offer letter.', timestamp: dayjs().subtract(2, 'hour').toISOString() }
];

export interface DealAIInsight {
  dealId: string;
  healthScore: number; // 0-100
  riskLevel: 'Low' | 'Medium' | 'High';
  winProbability: number; // 0-100
  predictedClosingDate: string;
  nextBestAction: string;
  riskAlerts: string[];
  upsellOpportunities: string[];
}

export const mockDealInsights: Record<string, DealAIInsight> = {
  'DEAL-001': {
    dealId: 'DEAL-001',
    healthScore: 88,
    riskLevel: 'Low',
    winProbability: 85,
    predictedClosingDate: dayjs().add(12, 'day').toISOString(),
    nextBestAction: 'Schedule a follow-up call to confirm receipt of the revised offer.',
    riskAlerts: [],
    upsellOpportunities: ['Offer premium interior design package', 'Propose dedicated parking space addon']
  },
  'DEAL-002': {
    dealId: 'DEAL-002',
    healthScore: 95,
    riskLevel: 'Low',
    winProbability: 95,
    predictedClosingDate: dayjs().add(4, 'day').toISOString(),
    nextBestAction: 'Send final contract for signature.',
    riskAlerts: [],
    upsellOpportunities: ['Property management service contract']
  }
};
