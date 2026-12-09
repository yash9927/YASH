import dayjs from 'dayjs';

export type TaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Waiting' | 'Completed';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskCategory = 'Meetings' | 'Calls' | 'Emails' | 'Property Visits' | 'Follow-ups' | 'Admin';

export interface TaskChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface TaskComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  customer?: string;
  lead?: string;
  property?: string;
  assignedTo: string;
  assigneeAvatar: string;
  createdBy: string;
  dueDate: string;
  tags: string[];
  checklist: TaskChecklistItem[];
  comments: TaskComment[];
  estimatedTime?: string;
  reminder?: string;
}

const _generateId = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;

export const mockTasks: Task[] = [
  {
    id: 'TASK-1',
    title: 'Prepare Contracts for Penthouse',
    description: 'Draft the initial sale agreement and verify all compliance documents with legal before sending to the client.',
    status: 'In Progress',
    priority: 'High',
    category: 'Admin',
    customer: 'Michael Chang',
    property: 'Skyline Penthouse',
    assignedTo: 'Sarah Jenkins',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=sarah',
    createdBy: 'Admin',
    dueDate: dayjs().add(1, 'day').toISOString(),
    tags: ['Legal', 'Contracts'],
    checklist: [
      { id: 'c1', text: 'Review title deed', isCompleted: true },
      { id: 'c2', text: 'Draft agreement', isCompleted: true },
      { id: 'c3', text: 'Send to legal for approval', isCompleted: false },
    ],
    comments: [
      { id: 'com1', author: 'Legal Team', avatar: 'https://i.pravatar.cc/150?u=legal', text: 'We need the updated tax forms before we can approve.', timestamp: dayjs().subtract(2, 'hour').toISOString() }
    ],
    estimatedTime: '2h 30m',
  },
  {
    id: 'TASK-2',
    title: 'Follow up on Marina Villa Lead',
    description: 'Call Emma regarding her interest in the Marina Villa property. She mentioned she wanted to see the floor plans.',
    status: 'To Do',
    priority: 'Medium',
    category: 'Follow-ups',
    lead: 'Emma Watson',
    property: 'Marina Villa',
    assignedTo: 'Alex Mercer',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=alex',
    createdBy: 'System',
    dueDate: dayjs().toISOString(),
    tags: ['Sales', 'Warm Lead'],
    checklist: [
      { id: 'c4', text: 'Attach floor plans', isCompleted: false },
      { id: 'c5', text: 'Call to confirm receipt', isCompleted: false },
    ],
    comments: [],
    estimatedTime: '15m',
    reminder: dayjs().add(2, 'hour').toISOString(),
  },
  {
    id: 'TASK-3',
    title: 'Conduct Virtual Tour',
    description: 'Host a virtual walkthrough of the Downtown Loft for the overseas investor group.',
    status: 'Review',
    priority: 'Urgent',
    category: 'Property Visits',
    customer: 'Investor Group A',
    property: 'Downtown Loft',
    assignedTo: 'Sarah Jenkins',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=sarah',
    createdBy: 'Admin',
    dueDate: dayjs().subtract(1, 'day').toISOString(),
    tags: ['VIP', 'Virtual'],
    checklist: [
      { id: 'c6', text: 'Set up Zoom link', isCompleted: true },
      { id: 'c7', text: 'Test camera equipment', isCompleted: true },
      { id: 'c8', text: 'Record session', isCompleted: true },
    ],
    comments: [],
    estimatedTime: '1h',
  },
  {
    id: 'TASK-4',
    title: 'Update Listing Photos',
    description: 'Upload the newly edited photos for the Highland Estate listing.',
    status: 'Completed',
    priority: 'Low',
    category: 'Admin',
    property: 'Highland Estate',
    assignedTo: 'Marketing Team',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=marketing',
    createdBy: 'Sarah Jenkins',
    dueDate: dayjs().subtract(3, 'day').toISOString(),
    tags: ['Marketing'],
    checklist: [
      { id: 'c9', text: 'Filter top 10 photos', isCompleted: true },
      { id: 'c10', text: 'Upload to portal', isCompleted: true },
    ],
    comments: [],
    estimatedTime: '30m',
  },
  {
    id: 'TASK-5',
    title: 'Email Market Report',
    description: 'Send Q3 market analysis report to all premium clients.',
    status: 'Waiting',
    priority: 'Medium',
    category: 'Emails',
    assignedTo: 'Alex Mercer',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=alex',
    createdBy: 'Admin',
    dueDate: dayjs().add(4, 'day').toISOString(),
    tags: ['Newsletter'],
    checklist: [
      { id: 'c11', text: 'Generate report PDF', isCompleted: false },
      { id: 'c12', text: 'Review mailing list', isCompleted: false },
    ],
    comments: [],
    estimatedTime: '1h',
  },
];
