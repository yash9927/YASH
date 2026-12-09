export type LeadStatus = 
  | 'new' 
  | 'ai_handling' 
  | 'hot' 
  | 'cold' 
  | 'booked' 
  | 'closed_won' 
  | 'closed_lost';

export type LeadSource = 'zillow' | 'facebook' | 'website';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  propertyInterest: string;
  lastActivityAt: string;
  assignedAgent: string;
  createdAt: string;
}

export interface Message {
  id: string;
  leadId: string;
  sender: 'ai' | 'lead' | 'agent';
  content: string;
  timestamp: string;
}