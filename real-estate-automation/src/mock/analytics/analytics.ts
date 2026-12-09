export const mockRevenueData = [
  { month: 'Jan', revenue: 1.2, target: 1.0 },
  { month: 'Feb', revenue: 1.5, target: 1.2 },
  { month: 'Mar', revenue: 1.4, target: 1.5 },
  { month: 'Apr', revenue: 2.1, target: 1.8 },
  { month: 'May', revenue: 2.5, target: 2.0 },
  { month: 'Jun', revenue: 2.8, target: 2.4 },
  { month: 'Jul', revenue: 3.2, target: 2.8 },
];

export const mockFunnelData = [
  { stage: 'Leads', count: 1250, fill: '#8B5CF6' },
  { stage: 'Qualified', count: 850, fill: '#A78BFA' },
  { stage: 'Proposals', count: 420, fill: '#C4B5FD' },
  { stage: 'Negotiation', count: 210, fill: '#DDD6FE' },
  { stage: 'Closed Won', count: 85, fill: '#10B981' },
];

export const mockAgentPerformance = [
  { name: 'Sarah Jenkins', closed: 12, active: 8, pipeline: 4.5 },
  { name: 'Alex Mercer', closed: 10, active: 12, pipeline: 5.2 },
  { name: 'David Chen', closed: 8, active: 6, pipeline: 2.8 },
  { name: 'Emma Watson', closed: 15, active: 5, pipeline: 3.9 },
  { name: 'Michael Ross', closed: 6, active: 9, pipeline: 1.5 },
];

export const mockPropertyDistribution = [
  { name: 'Luxury Condos', value: 45 },
  { name: 'Commercial', value: 25 },
  { name: 'Single Family', value: 20 },
  { name: 'Townhouses', value: 10 },
];

export const mockKPIs = {
  totalRevenue: '$14.7M',
  monthlyRevenue: '$3.2M',
  pipelineValue: '$24.5M',
  activeDeals: 142,
  wonDeals: 85,
  leadConversion: '12.4%',
  salesGrowth: '+18.2%',
  avgResponseTime: '1.2 hrs'
};
