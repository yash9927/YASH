export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';
export type NotificationModule = 'leads' | 'deals' | 'properties' | 'documents' | 'tasks' | 'meetings' | 'system' | 'automation' | 'ai';
export type NotificationStatus = 'unread' | 'read' | 'archived';

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  priority: NotificationPriority;
  module: NotificationModule;
  status: NotificationStatus;
  timestamp: string;
  isPinned: boolean;
  isFavorite: boolean;
  relatedId?: string; // e.g. Lead ID
  relatedUser?: {
    name: string;
    avatar?: string;
  };
  actions?: {
    label: string;
    actionType: string;
  }[];
}

export type ActivityType = 
  | 'lead_created' | 'lead_updated' | 'lead_assigned' 
  | 'deal_won' | 'deal_lost' 
  | 'property_added' | 'document_uploaded' 
  | 'task_completed' | 'meeting_scheduled' | 'calendar_updated'
  | 'user_login' | 'permission_changed' | 'role_updated'
  | 'report_generated' | 'ai_suggestion' | 'automation_executed'
  | 'system_backup' | 'api_created' | 'webhook_triggered';

export interface AppActivity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  department: string;
  priority: NotificationPriority;
  user?: {
    name: string;
    avatar?: string;
  };
}
