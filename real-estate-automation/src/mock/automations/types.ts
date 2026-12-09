export type WorkflowStatus = 'Active' | 'Paused' | 'Draft' | 'Error';

export type NodeType = 'TRIGGER' | 'CONDITION' | 'ACTION' | 'AI';

export interface WorkflowNode {
  id: string;
  type: NodeType;
  title: string;
  description: string;
  icon?: string;
  config?: Record<string, any>;
  nextNodes?: string[];
}

export interface AutomationWorkflow {
  id: string;
  name: string;
  status: WorkflowStatus;
  trigger: string;
  runs: number;
  successRate: number;
  lastRun: string;
  createdBy: string;
  updatedAt: string;
  nodes: WorkflowNode[];
}

export type RunStatus = 'Success' | 'Running' | 'Failed' | 'Cancelled';

export interface RunStep {
  id: string;
  name: string;
  timestamp: string;
  duration: string;
  status: 'Success' | 'Failed' | 'Pending';
  details?: string;
}

export interface AutomationRun {
  id: string;
  workflowId: string;
  workflowName: string;
  leadName?: string;
  startedAt: string;
  duration: string;
  status: RunStatus;
  steps: RunStep[];
  failedStep?: string;
  failureReason?: string;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  trigger: string;
  actionsCount: number;
  category: string;
  isPopular?: boolean;
}

export interface AutomationSettings {
  enableAutomation: boolean;
  allowAiActions: boolean;
  retryFailed: boolean;
  maxRetries: number;
  notifyOnFailure: boolean;
  notifyOnSuccess: boolean;
  businessHoursOnly: boolean;
}
