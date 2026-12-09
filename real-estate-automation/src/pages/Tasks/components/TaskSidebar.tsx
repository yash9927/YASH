import { CheckSquare, User, Calendar, Clock, AlertTriangle, Phone, Mail, Building, Briefcase } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';

export function TaskSidebar({ hook }: { hook: ReturnType<typeof useTasks> }) {
  
  const categories = [
    { label: 'All Tasks', icon: <Briefcase className="w-4 h-4" /> },
    { label: 'My Tasks', icon: <User className="w-4 h-4" /> },
    { label: 'Today', icon: <Calendar className="w-4 h-4" /> },
    { label: 'Overdue', icon: <AlertTriangle className="w-4 h-4 text-danger" /> },
  ];

  const types = [
    { label: 'Meetings', icon: <User className="w-4 h-4 text-brand-purple" /> },
    { label: 'Calls', icon: <Phone className="w-4 h-4 text-blue-500" /> },
    { label: 'Emails', icon: <Mail className="w-4 h-4 text-emerald-500" /> },
    { label: 'Property Visits', icon: <Building className="w-4 h-4 text-amber-500" /> },
    { label: 'Follow-ups', icon: <Clock className="w-4 h-4 text-indigo-500" /> },
    { label: 'Admin', icon: <CheckSquare className="w-4 h-4 text-text-secondary" /> },
  ];

  return (
    <div className="w-64 shrink-0 flex flex-col gap-6 hidden xl:flex overflow-y-auto pr-2 pb-8">
      
      {/* Primary Categories */}
      <div>
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 px-3">Views</h3>
        <div className="space-y-1">
          {categories.map(cat => {
            const isActive = hook.activeCategory === cat.label;
            return (
              <button 
                key={cat.label}
                onClick={() => hook.setActiveCategory(cat.label as any)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive ? 'bg-brand-purple/10 text-brand-purple' : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  {cat.icon}
                  {cat.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border/50" />

      {/* Task Types */}
      <div>
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 px-3">Categories</h3>
        <div className="space-y-1">
          {types.map(cat => {
            const isActive = hook.activeCategory === cat.label;
            return (
              <button 
                key={cat.label}
                onClick={() => hook.setActiveCategory(cat.label as any)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive ? 'bg-brand-purple/10 text-brand-purple' : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  {cat.icon}
                  {cat.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
