import type { AppNotification } from './types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'High Value Lead Assigned',
    description: 'Sarah Jenkins (Budget: $1.2M) has been assigned to you by the automation rule.',
    priority: 'high',
    module: 'leads',
    status: 'unread',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
    isPinned: false,
    isFavorite: false,
    relatedUser: { name: 'System Automation' },
    actions: [{ label: 'View Lead', actionType: 'open_lead' }]
  },
  {
    id: 'notif-2',
    title: 'Deal Won: 742 Evergreen Terrace',
    description: 'Congratulations! The deal for 742 Evergreen Terrace has been marked as won.',
    priority: 'urgent',
    module: 'deals',
    status: 'unread',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    isPinned: true,
    isFavorite: true,
    relatedUser: { name: 'Michael Scott', avatar: 'https://i.pravatar.cc/150?u=michael' },
  },
  {
    id: 'notif-3',
    title: 'New Document Uploaded',
    description: 'Purchase Agreement v2.pdf was uploaded to the Smith Deal.',
    priority: 'low',
    module: 'documents',
    status: 'read',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    isPinned: false,
    isFavorite: false,
    relatedUser: { name: 'Pam Beesly', avatar: 'https://i.pravatar.cc/150?u=pam' },
    actions: [{ label: 'Preview', actionType: 'view_document' }]
  },
  {
    id: 'notif-4',
    title: 'AI Smart Insight: Follow-up required',
    description: 'You haven\'t contacted John Doe in 7 days. AI suggests sending a check-in email.',
    priority: 'medium',
    module: 'ai',
    status: 'unread',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    isPinned: false,
    isFavorite: false,
    actions: [{ label: 'Draft Email', actionType: 'draft_ai_email' }]
  },
  {
    id: 'notif-5',
    title: 'Meeting Scheduled: Property Viewing',
    description: 'Viewing scheduled for 101 Main St at 2:00 PM tomorrow.',
    priority: 'medium',
    module: 'meetings',
    status: 'read',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    isPinned: false,
    isFavorite: false,
  },
  {
    id: 'notif-6',
    title: 'System Update Completed',
    description: 'v2.4.0 deployed successfully. No action required.',
    priority: 'low',
    module: 'system',
    status: 'read',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    isPinned: false,
    isFavorite: false,
  }
];
