export type IntegrationCategory = 
  | 'Communication'
  | 'Email'
  | 'Calendar'
  | 'Lead Sources'
  | 'Marketing'
  | 'Productivity'
  | 'Storage'
  | 'Payments'
  | 'Analytics'
  | 'AI'
  | 'Social Media'
  | 'Video Meetings'
  | 'CRM'
  | 'Other';

export type IntegrationStatus = 'connected' | 'not_connected' | 'requires_attention';

export interface Integration {
  id: string;
  name: string;
  provider: string;
  category: IntegrationCategory;
  description: string;
  status: IntegrationStatus;
  lastSynced?: string; // ISO date string
  connectedAccount?: string;
  logoUrl?: string; // We'll just use a mock or an icon from lucide mapped by name
}

export interface SyncHistoryEntry {
  id: string;
  integrationId: string;
  date: string;
  type: 'Automatic' | 'Manual';
  recordsSynced: number;
  durationMs: number;
  status: 'Successful' | 'Partial' | 'Failed' | 'Running';
  message: string;
}

export interface DataMapping {
  id: string;
  integrationId: string;
  crmField: string;
  externalField: string;
}
