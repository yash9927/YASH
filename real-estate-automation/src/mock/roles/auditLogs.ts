export interface AuditLog {
  id: string;
  action: string;
  target: string;
  performedBy: string;
  timestamp: string;
  type: 'Create' | 'Update' | 'Delete' | 'Assign';
}

export const mockAuditLogs: AuditLog[] = [
  { id: 'al-1', action: 'Added "Export" permission to', target: 'Sales Manager', performedBy: 'System Admin', timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'Update' },
  { id: 'al-2', action: 'Assigned role Sales Agent to', target: 'Michael Ross', performedBy: 'Sarah Jenkins', timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'Assign' },
  { id: 'al-3', action: 'Created new custom role', target: 'External Broker', performedBy: 'System Admin', timestamp: new Date(Date.now() - 172800000).toISOString(), type: 'Create' },
  { id: 'al-4', action: 'Removed "Delete" permission from', target: 'Marketing Manager', performedBy: 'System Admin', timestamp: new Date(Date.now() - 259200000).toISOString(), type: 'Update' },
];
