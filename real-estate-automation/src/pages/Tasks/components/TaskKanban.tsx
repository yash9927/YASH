import { DndContext, closestCorners, DragOverlay, defaultDropAnimationSideEffects } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTasks } from '../hooks/useTasks';
import { type TaskStatus, type Task } from '../../../mock/tasks/tasks';
import { Calendar, MessageSquare, CheckSquare } from 'lucide-react';
import dayjs from 'dayjs';
import { useState } from 'react';

const COLUMNS: TaskStatus[] = ['To Do', 'In Progress', 'Review', 'Waiting', 'Completed'];

export function TaskKanban({ hook }: { hook: ReturnType<typeof useTasks> }) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const handleDragStart = (event: any) => {
    const { active } = event;
    const task = hook.tasks.find(t => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEndWrapper = (event: any) => {
    setActiveTask(null);
    hook.handleDragEnd(event);
  };

  return (
    <div className="h-full flex overflow-x-auto overflow-y-hidden pb-4 snap-x">
      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEndWrapper}
      >
        <div className="flex gap-6 h-full min-h-0">
          {COLUMNS.map(colId => {
            const columnTasks = hook.tasks.filter(t => t.status === colId);
            return (
              <KanbanColumn 
                key={colId} 
                id={colId} 
                title={colId} 
                tasks={columnTasks} 
                onClickTask={(task) => hook.setSelectedTask(task)}
              />
            );
          })}
        </div>
        
        <DragOverlay dropAnimation={{ sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.4' } } }) }}>
          {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

function KanbanColumn({ id, title, tasks, onClickTask }: { id: string, title: string, tasks: Task[], onClickTask: (t: Task) => void }) {
  
  const colors: Record<string, string> = {
    'To Do': 'bg-surface/50 border-border/50 text-text-secondary',
    'In Progress': 'bg-brand-purple/5 border-brand-purple/20 text-brand-purple',
    'Review': 'bg-amber-500/5 border-amber-500/20 text-amber-600',
    'Waiting': 'bg-blue-500/5 border-blue-500/20 text-blue-600',
    'Completed': 'bg-success/5 border-success/20 text-success',
  };
  
  return (
    <div className="flex flex-col w-80 shrink-0 h-full max-h-full">
      <div className={`flex items-center justify-between mb-4 px-4 py-2 rounded-xl border ${colors[title]}`}>
        <h3 className="text-sm font-bold uppercase tracking-wider">{title}</h3>
        <span className="text-xs font-bold bg-bg px-2 py-0.5 rounded-md shadow-sm">{tasks.length}</span>
      </div>

      <div className="flex-1 bg-surface/50 border border-border/50 rounded-2xl p-3 overflow-y-auto min-h-[150px]">
        <SortableContext id={id} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-3 min-h-full">
            {tasks.map(task => (
              <SortableTaskCard key={task.id} task={task} onClick={() => onClickTask(task)} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}

function SortableTaskCard({ task, onClick }: { task: Task, onClick: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} onClick={onClick} />
    </div>
  );
}

function TaskCard({ task, isDragging, onClick }: { task: Task, isDragging?: boolean, onClick?: () => void }) {
  const priorityColors = {
    'Low': 'bg-surface text-text-secondary border-border/50',
    'Medium': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'High': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Urgent': 'bg-danger/10 text-danger border-danger/20',
  };

  const completedChecklist = task.checklist.filter(c => c.isCompleted).length;

  return (
    <div 
      onClick={onClick}
      className={`bg-bg border border-border/50 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-grab active:cursor-grabbing group ${isDragging ? 'shadow-xl rotate-2 scale-105 opacity-90' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <img src={task.assigneeAvatar} alt={task.assignedTo} className="w-6 h-6 rounded-full ring-2 ring-surface" />
      </div>

      <h4 className="text-sm font-semibold text-text-primary leading-snug mb-1 group-hover:text-brand-purple transition-colors">{task.title}</h4>
      <p className="text-xs text-text-secondary line-clamp-2 mb-4">{task.description}</p>

      <div className="flex items-center justify-between text-xs font-medium text-text-secondary pt-3 border-t border-border/50">
        <div className={`flex items-center gap-1 ${dayjs(task.dueDate).isBefore(dayjs(), 'day') && task.status !== 'Completed' ? 'text-danger' : ''}`}>
          <Calendar className="w-3.5 h-3.5" />
          {dayjs(task.dueDate).format('MMM D')}
        </div>
        
        <div className="flex items-center gap-3">
          {task.checklist.length > 0 && (
            <div className={`flex items-center gap-1 ${completedChecklist === task.checklist.length ? 'text-success' : ''}`}>
              <CheckSquare className="w-3.5 h-3.5" />
              {completedChecklist}/{task.checklist.length}
            </div>
          )}
          {task.comments.length > 0 && (
            <div className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" />
              {task.comments.length}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
