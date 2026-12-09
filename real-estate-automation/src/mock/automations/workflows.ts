export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Paused' | 'Draft' | 'Error' | 'Archived';
  trigger: string;
  nodes: any[];
  connections: any[];
  variables: any[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  lastRun: string;
  executionCount: number;
  successRate: number;
}

export const mockWorkflows: Workflow[] = [
  {
    id: 'w1',
    name: 'New Lead Follow-Up',
    description: 'Sends an email and creates a task when a new lead is created.',
    status: 'Active',
    trigger: 'New Lead Created',
    nodes: [],
    connections: [],
    variables: [],
    createdBy: 'System',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    lastRun: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    executionCount: 145,
    successRate: 98.5
  },
  {
    id: 'w2',
    name: 'Deal Won Notification',
    description: 'Notifies the team when a deal is moved to Closed Won.',
    status: 'Active',
    trigger: 'Deal Won',
    nodes: [],
    connections: [],
    variables: [],
    createdBy: 'Admin',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    executionCount: 42,
    successRate: 100
  },
  {
    id: 'w3',
    name: 'Inactive Lead Re-Engagement',
    description: 'Sends a sequence of emails to leads inactive for 30 days.',
    status: 'Paused',
    trigger: 'Scheduled Time',
    nodes: [],
    connections: [],
    variables: [],
    createdBy: 'Marketing',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    executionCount: 0,
    successRate: 0
  }
];
