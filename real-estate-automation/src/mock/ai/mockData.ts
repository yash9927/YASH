import type { AIKPI, AIConversation, AILead, AIActivity, AIRecommendation, AIPerformanceMetrics } from './types';

export const mockAiKpis: AIKPI[] = [
  { id: 'aikpi_1', label: 'AI Conversations', value: '4,284', previousValue: '3,620', percentChange: 18.4, trend: 'up' },
  { id: 'aikpi_2', label: 'Average Response Time', value: '8.2 sec', previousValue: '9.4 sec', percentChange: -12.6, trend: 'up' }, // Decrease is good
  { id: 'aikpi_3', label: 'Appointments Booked', value: '184', previousValue: '147', percentChange: 24.8, trend: 'up' },
  { id: 'aikpi_4', label: 'Human Handoffs', value: '42', previousValue: '46', percentChange: -8.2, trend: 'up' }, // Decrease is good
];

export const mockAiConversations: AIConversation[] = [
  {
    id: 'conv_1',
    leadId: 'lead_1',
    leadName: 'Sarah Johnson',
    lastMessage: 'Yes, Thursday afternoon works.',
    timestamp: new Date().toISOString(),
    status: 'AI Handling',
    leadScore: 92,
    priority: 'High',
    unreadCount: 0,
    propertyInterest: 'Modern Villa — Beverly Hills',
    budget: '$1.2M',
    timeline: '0–3 months',
    intent: 'High Purchase Intent',
    messages: [
      { id: 'm1', sender: 'Lead', text: "Hi, I'm interested in the villa I saw on your website. Is it still available?", timestamp: '10:00 AM' },
      { id: 'm2', sender: 'AI', text: "Absolutely. It's currently available. Would you like me to arrange a private showing this week?", timestamp: '10:01 AM', isAIGenerated: true, confidence: 98, intent: 'Showing Request', sentiment: 'Positive' },
      { id: 'm3', sender: 'Lead', text: "Yes, Thursday afternoon works.", timestamp: '10:15 AM' }
    ]
  },
  {
    id: 'conv_2',
    leadId: 'lead_2',
    leadName: 'Michael Anderson',
    lastMessage: 'Can you send me more details?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'AI Handling',
    leadScore: 78,
    priority: 'Medium',
    unreadCount: 1,
    propertyInterest: 'Downtown Loft',
    budget: '$850k',
    timeline: '3-6 months',
    intent: 'Information Gathering',
    messages: [
      { id: 'm4', sender: 'Lead', text: 'Can you send me more details?', timestamp: '09:15 AM' }
    ]
  },
  {
    id: 'conv_3',
    leadId: 'lead_3',
    leadName: 'Emma Brown',
    lastMessage: 'I want to speak with someone.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    status: 'Human Required',
    leadScore: 61,
    priority: 'Urgent',
    unreadCount: 2,
    propertyInterest: 'Suburban Family Home',
    budget: 'Undisclosed',
    timeline: 'ASAP',
    intent: 'Agent Request',
    messages: [
      { id: 'm5', sender: 'Lead', text: 'I want to speak with someone.', timestamp: '08:00 AM' }
    ]
  }
];

export const mockAiLeads: AILead[] = [
  {
    id: 'lead_1',
    name: 'Sarah Johnson',
    score: 92,
    intent: 'High Purchase',
    temperature: 'Hot',
    engagement: 'High',
    property: 'Modern Villa — Beverly Hills',
    budget: '$1.2M',
    timeline: '0–3 months',
    status: 'AI Handling',
    recommendedAction: 'Schedule Showing',
    aiSummary: 'Sarah has shown strong purchase intent and responded positively to property information. She has confirmed a preferred showing window and appears ready for agent follow-up.',
    nextBestAction: 'Schedule private showing within 24 hours.'
  },
  {
    id: 'lead_2',
    name: 'Michael Anderson',
    score: 78,
    intent: 'Information Gathering',
    temperature: 'Warm',
    engagement: 'Medium',
    property: 'Downtown Loft',
    budget: '$850k',
    timeline: '3-6 months',
    status: 'AI Handling',
    recommendedAction: 'Send Info Packet',
    aiSummary: 'Michael is exploring downtown lofts and is in the information gathering phase. Sent property packet, awaiting response.',
    nextBestAction: 'Send automated follow-up in 2 days.'
  },
  {
    id: 'lead_3',
    name: 'Emma Brown',
    score: 61,
    intent: 'Frustrated / Agent Request',
    temperature: 'Critical',
    engagement: 'Low',
    property: 'Suburban Family Home',
    budget: 'Undisclosed',
    timeline: 'ASAP',
    status: 'Human Required',
    recommendedAction: 'Call Immediately',
    aiSummary: 'Emma explicitly requested human contact after receiving automated responses. Handoff triggered.',
    nextBestAction: 'Agent phone call immediately.'
  }
];

export const mockAiActivities: AIActivity[] = [
  { id: 'act_1', type: 'Appointment', title: 'AI booked showing with David Wilson', leadName: 'David Wilson', timestamp: new Date().toISOString(), iconType: 'calendar' },
  { id: 'act_2', type: 'Qualification', title: 'AI qualified Michael Anderson as Hot', leadName: 'Michael Anderson', timestamp: new Date(Date.now() - 3600000).toISOString(), previousState: 'Warm', newState: 'Hot', iconType: 'flame' },
  { id: 'act_3', type: 'Message', title: 'AI responded to Sarah Johnson', leadName: 'Sarah Johnson', timestamp: new Date(Date.now() - 7200000).toISOString(), iconType: 'message' },
  { id: 'act_4', type: 'Handoff', title: 'AI requested human assistance for Emma Brown', leadName: 'Emma Brown', timestamp: new Date(Date.now() - 10800000).toISOString(), reason: 'Explicit Agent Request', iconType: 'alert' },
];

export const mockAiRecommendations: AIRecommendation[] = [
  { id: 'rec_1', type: 'High', title: 'Action Required', description: '12 leads have shown strong purchase intent but have not been contacted by an agent.', actionText: 'Review Leads' },
  { id: 'rec_2', type: 'Medium', title: 'Follow-up Needed', description: '8 leads have stopped responding after receiving property information.', actionText: 'Start Follow-up' },
  { id: 'rec_3', type: 'Opportunity', title: 'Pattern Detected', description: 'Three leads are repeatedly viewing properties in the same price range.', actionText: 'View Leads' },
];

export const mockAiPerformanceSeries: AIPerformanceMetrics[] = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    aiResponseTime: Math.random() * 5 + 5, // 5-10 sec
    humanResponseTime: Math.random() * 300 + 120, // 2-7 mins
    qualificationRate: Math.floor(Math.random() * 20) + 60, // 60-80%
    appointmentRate: Math.floor(Math.random() * 10) + 15, // 15-25%
    conversionRate: Math.floor(Math.random() * 5) + 8, // 8-13%
    handoffRate: Math.floor(Math.random() * 10) + 5, // 5-15%
  };
});
