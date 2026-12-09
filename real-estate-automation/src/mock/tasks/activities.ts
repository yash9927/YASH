import dayjs from 'dayjs';

export type ActivityType = 'created' | 'updated' | 'comment' | 'status_change' | 'assignment' | 'checklist';

export interface TaskActivity {
  id: string;
  taskId: string;
  type: ActivityType;
  user: string;
  userAvatar: string;
  description: string;
  timestamp: string;
}

export const mockActivities: TaskActivity[] = [
  {
    id: 'act-1',
    taskId: 'TASK-1',
    type: 'created',
    user: 'Admin',
    userAvatar: 'https://i.pravatar.cc/150?u=admin',
    description: 'created this task',
    timestamp: dayjs().subtract(2, 'day').toISOString(),
  },
  {
    id: 'act-2',
    taskId: 'TASK-1',
    type: 'assignment',
    user: 'Admin',
    userAvatar: 'https://i.pravatar.cc/150?u=admin',
    description: 'assigned to Sarah Jenkins',
    timestamp: dayjs().subtract(2, 'day').add(5, 'minute').toISOString(),
  },
  {
    id: 'act-3',
    taskId: 'TASK-1',
    type: 'status_change',
    user: 'Sarah Jenkins',
    userAvatar: 'https://i.pravatar.cc/150?u=sarah',
    description: 'moved from To Do to In Progress',
    timestamp: dayjs().subtract(1, 'day').toISOString(),
  },
  {
    id: 'act-4',
    taskId: 'TASK-1',
    type: 'checklist',
    user: 'Sarah Jenkins',
    userAvatar: 'https://i.pravatar.cc/150?u=sarah',
    description: 'completed 2 checklist items',
    timestamp: dayjs().subtract(3, 'hour').toISOString(),
  }
];
