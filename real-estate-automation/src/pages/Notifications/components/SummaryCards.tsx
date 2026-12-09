
import { Bell, Activity, AtSign, Clock, Users, Zap } from 'lucide-react';

const kpis = [
  { label: 'Unread', value: '12', icon: Bell, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Mentions', value: '4', icon: AtSign, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Pending Approvals', value: '2', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
  { label: "Today's Activities", value: '28', icon: Activity, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Meeting Alerts', value: '1', icon: Users, color: 'text-danger', bg: 'bg-danger/10' },
  { label: 'System Alerts', value: '0', icon: Zap, color: 'text-text-secondary', bg: 'bg-surface-hover' },
];

export function SummaryCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {kpis.map((kpi, idx) => (
        <div 
          key={idx} 
          className="bg-surface border border-border/50 rounded-xl p-4 flex flex-col items-start gap-3 shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform duration-300"
        >
          <div className={`p-2 rounded-lg ${kpi.bg}`}>
            <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
          </div>
          <div>
            <h4 className="text-2xl font-bold text-text-primary">{kpi.value}</h4>
            <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{kpi.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
