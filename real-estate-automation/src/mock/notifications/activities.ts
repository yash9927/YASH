import type { AppActivity } from './types';

export const mockActivities: AppActivity[] = [
  {
    id: 'act-1',
    type: 'deal_won',
    title: 'Deal Won',
    description: '742 Evergreen Terrace closed for $850k.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    department: 'Sales',
    priority: 'high',
    user: { name: 'Michael Scott', avatar: 'https://i.pravatar.cc/150?u=michael' }
  },
  {
    id: 'act-2',
    type: 'lead_assigned',
    title: 'Lead Assigned',
    description: 'Sarah Jenkins assigned to Sales Team Alpha.',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    department: 'Sales',
    priority: 'medium',
    user: { name: 'System Automation' }
  },
  {
    id: 'act-3',
    type: 'document_uploaded',
    title: 'Document Uploaded',
    description: 'Purchase_Agreement_v2.pdf uploaded.',
    timestamp: new Date(Date.now() - 1000 * 60 * 150).toISOString(),
    department: 'Legal',
    priority: 'low',
    user: { name: 'Pam Beesly', avatar: 'https://i.pravatar.cc/150?u=pam' }
  },
  {
    id: 'act-4',
    type: 'meeting_scheduled',
    title: 'Meeting Scheduled',
    description: 'Viewing at 101 Main St with John Doe.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    department: 'Sales',
    priority: 'medium',
    user: { name: 'Jim Halpert', avatar: 'https://i.pravatar.cc/150?u=jim' }
  },
  {
    id: 'act-5',
    type: 'ai_suggestion',
    title: 'AI Insight Generated',
    description: 'Generated follow-up email draft for 3 dormant leads.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    department: 'Marketing',
    priority: 'medium',
    user: { name: 'AI Assistant' }
  },
  {
    id: 'act-6',
    type: 'system_backup',
    title: 'System Backup',
    description: 'Daily database snapshot completed successfully.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    department: 'IT',
    priority: 'low',
    user: { name: 'System' }
  }
];
