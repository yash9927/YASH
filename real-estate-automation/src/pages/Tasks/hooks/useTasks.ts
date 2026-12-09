import { useState } from 'react';
import { type Task, type TaskStatus, type TaskCategory } from '../../../mock/tasks/tasks';
import { useAppStore } from '../../../store/useAppStore';
import { mockActivities, type TaskActivity } from '../../../mock/tasks/activities';
import type { DragEndEvent } from '@dnd-kit/core';

import dayjs from 'dayjs';

export function useTasks() {
  const tasks = useAppStore(state => state.tasks);
  const updateTask = useAppStore(state => state.updateTask);
  const [activities] = useState<TaskActivity[]>(mockActivities);
  const [view, setView] = useState<'table' | 'kanban'>('table');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<TaskCategory | 'All Tasks' | 'My Tasks' | 'Today' | 'Overdue'>('All Tasks');
  
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = tasks.filter(task => {
    // Search
    if (search && !task.title.toLowerCase().includes(search.toLowerCase()) && !task.customer?.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    // Category filtering
    if (activeCategory === 'My Tasks' && task.assignedTo !== 'Sarah Jenkins') return false; // assuming Sarah is current user
    if (activeCategory === 'Today') {
      if (!dayjs(task.dueDate).isSame(dayjs(), 'day')) return false;
    }
    if (activeCategory === 'Overdue') {
      if (dayjs(task.dueDate).isBefore(dayjs(), 'day') && task.status !== 'Completed') return false;
    }
    if (['Meetings', 'Calls', 'Emails', 'Property Visits', 'Follow-ups', 'Admin'].includes(activeCategory)) {
      if (task.category !== activeCategory) return false;
    }

    return true;
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find(t => t.id === activeId);
    if (!activeTask) return;

    // Check if dropping onto a column
    const statuses: TaskStatus[] = ['To Do', 'In Progress', 'Review', 'Waiting', 'Completed'];
    if (statuses.includes(overId as TaskStatus)) {
      updateTask(activeId, { status: overId as TaskStatus });
      return;
    }

    // Check if dropping onto another task to reorder (basic implementation)
    const overTask = tasks.find(t => t.id === overId);
    if (overTask && overTask.status !== activeTask.status) {
      updateTask(activeId, { status: overTask.status });
    }
  };

  const toggleTaskCompletion = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      updateTask(taskId, { status: task.status === 'Completed' ? 'To Do' : 'Completed' });
    }
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    activities,
    view, setView,
    search, setSearch,
    activeCategory, setActiveCategory,
    selectedTask, setSelectedTask,
    isModalOpen, setIsModalOpen,
    handleDragEnd,
    toggleTaskCompletion,
  };
}
