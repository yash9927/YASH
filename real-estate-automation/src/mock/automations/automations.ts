import type { AutomationWorkflow, AutomationRun, WorkflowTemplate } from './types';

export const mockAutomations: AutomationWorkflow[] = [
  {
    id: 'wf_1',
    name: 'New Lead Qualification',
    status: 'Active',
    trigger: 'New lead created',
    runs: 1284,
    successRate: 98.4,
    lastRun: '2 min ago',
    createdBy: 'Admin',
    updatedAt: 'Today',
    nodes: [
      { id: 'n1', type: 'TRIGGER', title: 'New Lead Created', description: 'When a new lead enters the CRM', config: { source: 'Website' } },
      { id: 'n2', type: 'AI', title: 'AI Qualify Lead', description: 'Analyze intent and budget', config: { minConfidence: 80 } },
      { id: 'n3', type: 'CONDITION', title: 'Lead Score > 80?', description: 'Branch based on AI score', config: { field: 'score', operator: '>', value: 80 } },
      { id: 'n4', type: 'ACTION', title: 'Assign to Senior Agent', description: 'Route to top performers', config: { assignTo: 'Round Robin' } }
    ]
  },
  {
    id: 'wf_2',
    name: 'Lead Follow-up',
    status: 'Active',
    trigger: 'No response for 24 hours',
    runs: 684,
    successRate: 96.8,
    lastRun: '15 min ago',
    createdBy: 'Sarah M.',
    updatedAt: 'Yesterday',
    nodes: [
      { id: 'n1', type: 'TRIGGER', title: 'No Response', description: 'Triggered after 24h silence', config: { delay: '24h' } },
      { id: 'n2', type: 'ACTION', title: 'Send Email', description: 'Automated check-in email', config: { template: 'FollowUp_1' } },
    ]
  },
  {
    id: 'wf_3',
    name: 'Appointment Reminder',
    status: 'Active',
    trigger: '24 hours before appointment',
    runs: 432,
    successRate: 99.1,
    lastRun: '1 hour ago',
    createdBy: 'Admin',
    updatedAt: 'Last week',
    nodes: [
      { id: 'n1', type: 'TRIGGER', title: 'Upcoming Appointment', description: '24 hours prior', config: {} },
      { id: 'n2', type: 'ACTION', title: 'Send SMS', description: 'Reminder with address', config: {} },
    ]
  },
  {
    id: 'wf_4',
    name: 'High Intent Assignment',
    status: 'Error',
    trigger: 'Lead Score > 90',
    runs: 145,
    successRate: 85.0,
    lastRun: '2 hours ago',
    createdBy: 'Admin',
    updatedAt: 'Last month',
    nodes: [
      { id: 'n1', type: 'TRIGGER', title: 'Score Changed', description: 'When score hits 90+', config: {} },
      { id: 'n2', type: 'ACTION', title: 'Create Task', description: 'Call immediately', config: {} },
    ]
  }
];

export const mockRuns: AutomationRun[] = [
  {
    id: 'run_1',
    workflowId: 'wf_1',
    workflowName: 'New Lead Qualification',
    leadName: 'James Carter',
    startedAt: new Date(Date.now() - 120000).toISOString(),
    duration: '2.4s',
    status: 'Success',
    steps: [
      { id: 's1', name: 'Trigger received (New Lead)', timestamp: new Date(Date.now() - 120000).toISOString(), duration: '0.1s', status: 'Success' },
      { id: 's2', name: 'AI Qualify Lead', timestamp: new Date(Date.now() - 119900).toISOString(), duration: '1.8s', status: 'Success', details: 'Score: 92, Intent: High' },
      { id: 's3', name: 'Condition (Score > 80)', timestamp: new Date(Date.now() - 118100).toISOString(), duration: '0.1s', status: 'Success', details: 'Evaluated: TRUE' },
      { id: 's4', name: 'Assign to Senior Agent', timestamp: new Date(Date.now() - 118000).toISOString(), duration: '0.4s', status: 'Success', details: 'Assigned to: Alex Morgan' }
    ]
  },
  {
    id: 'run_2',
    workflowId: 'wf_4',
    workflowName: 'High Intent Assignment',
    leadName: 'Emma Brown',
    startedAt: new Date(Date.now() - 7200000).toISOString(),
    duration: '1.1s',
    status: 'Failed',
    failedStep: 'Create Task',
    failureReason: 'Missing assignee configuration in node parameters.',
    steps: [
      { id: 's1', name: 'Trigger received (Score Changed)', timestamp: new Date(Date.now() - 7200000).toISOString(), duration: '0.1s', status: 'Success' },
      { id: 's2', name: 'Create Task', timestamp: new Date(Date.now() - 7199900).toISOString(), duration: '1.0s', status: 'Failed', details: 'Validation Error: No owner specified.' },
    ]
  },
  {
    id: 'run_3',
    workflowId: 'wf_2',
    workflowName: 'Lead Follow-up',
    leadName: 'Michael Anderson',
    startedAt: new Date(Date.now() - 86400000).toISOString(),
    duration: '0.8s',
    status: 'Success',
    steps: [
      { id: 's1', name: 'Trigger received (24h No Response)', timestamp: new Date(Date.now() - 86400000).toISOString(), duration: '0.1s', status: 'Success' },
      { id: 's2', name: 'Send Email', timestamp: new Date(Date.now() - 86399900).toISOString(), duration: '0.7s', status: 'Success' },
    ]
  }
];

export const mockTemplates: WorkflowTemplate[] = [
  { id: 'tpl_1', name: 'New Lead Qualification', description: 'Automatically score and qualify new inbound leads using AI.', trigger: 'New Lead Created', actionsCount: 4, category: 'AI', isPopular: true },
  { id: 'tpl_2', name: 'Instant Lead Response', description: 'Send an immediate welcome SMS and email when a lead registers.', trigger: 'New Lead Created', actionsCount: 2, category: 'Communication', isPopular: true },
  { id: 'tpl_3', name: '24-Hour Follow-up', description: 'Nurture leads who haven\'t responded within the first day.', trigger: 'No Response', actionsCount: 3, category: 'Lead Nurturing' },
  { id: 'tpl_4', name: 'Appointment Reminder', description: 'Reduce no-shows with automated 24h SMS reminders.', trigger: 'Upcoming Appointment', actionsCount: 1, category: 'Appointments' },
  { id: 'tpl_5', name: 'High Intent Lead Assignment', description: 'Instantly route hot leads to your best performing agents.', trigger: 'Lead Score > 90', actionsCount: 2, category: 'Sales' },
  { id: 'tpl_6', name: 'Property Recommendation', description: 'Have AI suggest similar properties when a lead views a listing.', trigger: 'Property Inquiry', actionsCount: 3, category: 'AI' },
];
