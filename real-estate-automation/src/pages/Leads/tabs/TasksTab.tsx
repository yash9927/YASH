import { type Lead } from "../../../mock/leads/leads";
import { Plus, GripVertical, CheckCircle2, Clock, MoreHorizontal } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useState } from "react";

export function TasksTab({ lead }: { lead: Lead }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Send commercial floor plans', priority: 'High', due: 'Today, 5:00 PM', completed: false },
    { id: 2, title: 'Call to confirm requirements', priority: 'Medium', due: 'Tomorrow, 10:00 AM', completed: false },
    { id: 3, title: 'Initial intro email', priority: 'Low', due: 'Oct 20, 2023', completed: true },
  ]);

  const toggleTask = (id: number) => {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-text-primary">Action Items</h3>
        <Button size="sm" variant="outline" className="rounded-xl gap-2 h-9">
          <Plus className="w-4 h-4" /> Add Task
        </Button>
      </div>

      <div className="space-y-3">
        {tasks.map(task => (
          <div key={task.id} className={`flex items-center gap-3 p-3 bg-bg border border-border/50 rounded-xl group transition-all ${task.completed ? 'opacity-60' : 'hover:border-brand-purple/50'}`}>
            <button className="cursor-grab active:cursor-grabbing text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
              <GripVertical className="w-4 h-4" />
            </button>
            <button onClick={() => toggleTask(task.id)} className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${task.completed ? 'bg-emerald-500 border-emerald-500 text-bg' : 'border-border/50 hover:border-brand-purple'}`}>
              {task.completed && <CheckCircle2 className="w-3 h-3" />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate transition-all ${task.completed ? 'text-text-secondary line-through' : 'text-text-primary'}`}>{task.title}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {!task.completed && (
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  task.priority === 'High' ? 'bg-danger/10 text-danger' : 
                  task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-600' : 'bg-surface-hover text-text-secondary'
                }`}>{task.priority}</span>
              )}
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Clock className="w-3.5 h-3.5" />
                {task.due}
              </div>
              <button className="p-1 text-text-secondary hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
