export interface AIKPI {
  id: string;
  label: string;
  value: string | number;
  previousValue: string | number;
  percentChange: number;
  trend: 'up' | 'down' | 'neutral';
}

export type AIConversationStatus = 'AI Handling' | 'Human Handling' | 'Human Required';

export interface AIMessage {
  id: string;
  sender: 'AI' | 'Lead' | 'Human';
  text: string;
  timestamp: string;
  isAIGenerated?: boolean;
  confidence?: number;
  intent?: string;
  sentiment?: string;
}

export interface AIConversation {
  id: string;
  leadId: string;
  leadName: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  status: AIConversationStatus;
  leadScore: number;
  priority: 'High' | 'Medium' | 'Low' | 'Urgent';
  unreadCount: number;
  propertyInterest: string;
  budget: string;
  timeline: string;
  intent: string;
  messages: AIMessage[];
}

export type LeadTemperature = 'Hot' | 'Warm' | 'Cold' | 'Critical';

export interface AILead {
  id: string;
  name: string;
  score: number;
  intent: string;
  temperature: LeadTemperature;
  engagement: string;
  property: string;
  budget: string;
  timeline: string;
  status: AIConversationStatus;
  recommendedAction: string;
  aiSummary: string;
  nextBestAction: string;
}

export interface AIActivity {
  id: string;
  type: 'Message' | 'Qualification' | 'Appointment' | 'FollowUp' | 'Assignment' | 'Handoff' | 'System';
  title: string;
  leadName?: string;
  timestamp: string;
  reason?: string;
  previousState?: string;
  newState?: string;
  iconType: string;
}

export type RecommendationPriority = 'High' | 'Medium' | 'Opportunity';

export interface AIRecommendation {
  id: string;
  type: RecommendationPriority;
  title: string;
  description: string;
  actionText: string;
}

export interface AIPerformanceMetrics {
  date: string;
  aiResponseTime: number;
  humanResponseTime: number;
  qualificationRate: number;
  appointmentRate: number;
  conversionRate: number;
  handoffRate: number;
}
