export interface AIInsightData {
  pipelineHealth: number; // 0-100
  revenueForecast: { month: string; value: number }[];
  urgentTasks: { id: string; title: string; due: string }[];
  riskAlerts: { id: string; message: string; severity: 'high' | 'medium' }[];
  upcomingMeetings: { id: string; title: string; time: string }[];
}

export const mockAiInsights: AIInsightData = {
  pipelineHealth: 85,
  revenueForecast: [
    { month: 'Jan', value: 2.1 },
    { month: 'Feb', value: 3.4 },
    { month: 'Mar', value: 4.2 },
    { month: 'Apr', value: 3.8 },
    { month: 'May', value: 5.5 },
    { month: 'Jun', value: 7.2 },
  ],
  urgentTasks: [
    { id: 't1', title: 'Send revised contract to Summit Group', due: 'Today, 2:00 PM' },
    { id: 't2', title: 'Follow up with Emma Watson', due: 'Today, 4:30 PM' },
  ],
  riskAlerts: [
    { id: 'r1', message: 'Skyline Penthouse deal stalled in negotiation for 14 days.', severity: 'high' },
    { id: 'r2', message: 'Brokerage agreement expiring next week.', severity: 'medium' },
  ],
  upcomingMeetings: [
    { id: 'm1', title: 'Property Tour: Marina Villa', time: 'Tomorrow, 10:00 AM' },
    { id: 'm2', title: 'Client Sync: Marcus Holdings', time: 'Tomorrow, 2:30 PM' },
  ]
};
