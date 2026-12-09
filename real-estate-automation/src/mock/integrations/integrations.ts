import type { Integration, SyncHistoryEntry, DataMapping } from './types';

export const mockIntegrations: Integration[] = [
  {
    id: 'int_google_calendar',
    name: 'Google Calendar',
    provider: 'Google',
    category: 'Calendar',
    description: 'Two-way sync for meetings, tours, and follow-ups.',
    status: 'connected',
    lastSynced: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    connectedAccount: 'agent@reaplatform.com'
  },
  {
    id: 'int_slack',
    name: 'Slack',
    provider: 'Slack Technologies',
    category: 'Communication',
    description: 'Get instant notifications for new leads and deal updates.',
    status: 'connected',
    lastSynced: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    connectedAccount: '#sales-alerts'
  },
  {
    id: 'int_hubspot',
    name: 'HubSpot',
    provider: 'HubSpot',
    category: 'Marketing',
    description: 'Sync marketing campaigns and lead source data.',
    status: 'requires_attention',
    lastSynced: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    connectedAccount: 'marketing@reaplatform.com'
  },
  {
    id: 'int_zapier',
    name: 'Zapier',
    provider: 'Zapier',
    category: 'Productivity',
    description: 'Connect to 5,000+ apps without writing any code.',
    status: 'not_connected',
  },
  {
    id: 'int_openai',
    name: 'OpenAI',
    provider: 'OpenAI',
    category: 'AI',
    description: 'Power your AI Assistant and smart insights with GPT-4.',
    status: 'connected',
    lastSynced: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    connectedAccount: 'org-abc123def456'
  },
  {
    id: 'int_gmail',
    name: 'Gmail',
    provider: 'Google',
    category: 'Email',
    description: 'Automatically log emails to leads and deals.',
    status: 'not_connected',
  },
  {
    id: 'int_zoom',
    name: 'Zoom',
    provider: 'Zoom Video Communications',
    category: 'Video Meetings',
    description: 'Automatically generate meeting links for calendar events.',
    status: 'not_connected',
  },
  {
    id: 'int_stripe',
    name: 'Stripe',
    provider: 'Stripe',
    category: 'Payments',
    description: 'Collect deposits and process invoices instantly.',
    status: 'not_connected',
  }
];

export const mockSyncHistory: SyncHistoryEntry[] = [
  {
    id: 'sh_1',
    integrationId: 'int_google_calendar',
    date: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    type: 'Automatic',
    recordsSynced: 12,
    durationMs: 450,
    status: 'Successful',
    message: 'Synced 12 calendar events successfully.'
  },
  {
    id: 'sh_2',
    integrationId: 'int_hubspot',
    date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    type: 'Automatic',
    recordsSynced: 0,
    durationMs: 1200,
    status: 'Failed',
    message: 'Authentication token expired. Please reconnect.'
  },
  {
    id: 'sh_3',
    integrationId: 'int_google_calendar',
    date: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    type: 'Automatic',
    recordsSynced: 3,
    durationMs: 310,
    status: 'Successful',
    message: 'Synced 3 calendar events successfully.'
  },
];

export const mockDataMappings: DataMapping[] = [
  { id: 'dm_1', integrationId: 'int_hubspot', crmField: 'First Name', externalField: 'firstname' },
  { id: 'dm_2', integrationId: 'int_hubspot', crmField: 'Last Name', externalField: 'lastname' },
  { id: 'dm_3', integrationId: 'int_hubspot', crmField: 'Email', externalField: 'email' },
  { id: 'dm_4', integrationId: 'int_hubspot', crmField: 'Phone', externalField: 'phone' },
];
