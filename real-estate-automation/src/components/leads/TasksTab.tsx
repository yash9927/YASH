import { mockLeadTasks } from "../../mock/leads/leadTasks";
import { CheckCircle2, Circle } from "lucide-react";

export function TasksTab({ leadId }: { leadId: string }) {
  const tasks = mockLeadTasks[leadId] || [];

  return (
    <div className="space-y-4 pt-4">
      {tasks.length === 0 ? (
        <div className="text-center py-8 text-text-secondary text-sm">No tasks assigned.</div>
      ) : (
        tasks.map(task => (
          <div key={task.id} className={`flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${task.isCompleted ? 'bg-bg/50 border-transparent opacity-60' : 'bg-surface border-border/50 hover:border-emerald-500/30 shadow-sm'}`}>
            <button className={`mt-0.5 shrink-0 ${task.isCompleted ? 'text-emerald-500' : 'text-text-secondary hover:text-emerald-500'}`}>
              {task.isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${task.isCompleted ? 'text-text-secondary line-through' : 'text-text-primary'}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-text-secondary font-medium">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                {!task.isCompleted && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                    task.priority === 'High' ? 'bg-danger/10 text-danger' : 
                    task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-600' : 
                    'bg-surface-hover text-text-secondary'
                  }`}>
                    {task.priority}
                  </span>
                )}
                <span className="text-xs text-text-secondary border-l border-border/50 pl-3">
                  Assignee: {task.assignedTo}
                </span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
