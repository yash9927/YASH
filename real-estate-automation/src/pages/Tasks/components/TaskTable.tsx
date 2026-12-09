import { useTasks } from '../hooks/useTasks';
import dayjs from 'dayjs';
import { Calendar, CheckCircle2, Circle } from 'lucide-react';

export function TaskTable({ hook }: { hook: ReturnType<typeof useTasks> }) {
  
  const priorityColors = {
    'Low': 'bg-surface text-text-secondary border-border/50',
    'Medium': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'High': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Urgent': 'bg-danger/10 text-danger border-danger/20',
  };

  const statusColors = {
    'To Do': 'bg-surface text-text-secondary border-border/50',
    'In Progress': 'bg-brand-purple/10 text-brand-purple border-brand-purple/20',
    'Review': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Waiting': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Completed': 'bg-success/10 text-success border-success/20',
  };

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] shadow-soft overflow-hidden flex flex-col h-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="border-b border-border/50 bg-bg/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider w-10"></th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Task Name</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Priority</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Assignee</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Due Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.tasks.map(task => {
              const isOverdue = dayjs(task.dueDate).isBefore(dayjs(), 'day') && task.status !== 'Completed';
              return (
                <tr 
                  key={task.id} 
                  onClick={() => hook.setSelectedTask(task)}
                  className="hover:bg-surface-hover transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4" onClick={(e) => { e.stopPropagation(); hook.toggleTaskCompletion(task.id); }}>
                    {task.status === 'Completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-success transition-transform group-hover:scale-110" />
                    ) : (
                      <Circle className="w-5 h-5 text-text-secondary hover:text-brand-purple transition-colors" />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className={`text-sm font-semibold text-text-primary ${task.status === 'Completed' ? 'line-through text-text-secondary' : ''}`}>{task.title}</p>
                    <p className="text-xs text-text-secondary mt-0.5">{task.customer || task.property}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${statusColors[task.status]}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${priorityColors[task.priority]}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <img src={task.assigneeAvatar} alt={task.assignedTo} className="w-6 h-6 rounded-full ring-2 ring-surface" />
                      <span className="text-sm font-medium text-text-secondary">{task.assignedTo}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-1.5 text-sm font-medium ${isOverdue ? 'text-danger' : 'text-text-secondary'}`}>
                      <Calendar className="w-4 h-4" />
                      {dayjs(task.dueDate).format('MMM D')}
                    </div>
                  </td>
                </tr>
              );
            })}
            
            {hook.tasks.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-text-secondary">
                  No tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
