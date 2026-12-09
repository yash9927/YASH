import { CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import dayjs from 'dayjs';

export function TaskKPIs({ hook }: { hook: ReturnType<typeof useTasks> }) {
  const { allTasks } = hook;
  
  const completedToday = allTasks.filter(t => t.status === 'Completed').length;
  const overdue = allTasks.filter(t => dayjs(t.dueDate).isBefore(dayjs(), 'day') && t.status !== 'Completed').length;
  const _upcoming = allTasks.filter(t => dayjs(t.dueDate).isAfter(dayjs(), 'day') && t.status !== 'Completed').length;
  
  const completionRate = allTasks.length > 0 ? Math.round((allTasks.filter(t => t.status === 'Completed').length / allTasks.length) * 100) : 0;

  const kpis = [
    { label: 'Total Tasks', value: allTasks.length, icon: <TrendingUp className="w-5 h-5 text-brand-purple" />, bg: 'bg-brand-purple/10' },
    { label: 'Completed', value: completedToday, icon: <CheckCircle2 className="w-5 h-5 text-success" />, bg: 'bg-success/10' },
    { label: 'Overdue', value: overdue, icon: <AlertTriangle className="w-5 h-5 text-danger" />, bg: 'bg-danger/10' },
    { label: 'Completion Rate', value: `${completionRate}%`, icon: <Clock className="w-5 h-5 text-indigo-500" />, bg: 'bg-indigo-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi, i) => (
        <div key={i} className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">{kpi.label}</p>
              <h3 className="text-2xl font-display font-bold text-text-primary tracking-tight">{kpi.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${kpi.bg} group-hover:scale-110 transition-transform duration-300`}>
              {kpi.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
