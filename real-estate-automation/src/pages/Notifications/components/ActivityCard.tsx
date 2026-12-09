
import type { AppActivity } from '../../../mock/notifications/types';
import { 
  Plus, Edit2, UserPlus, Trophy, AlertTriangle, Building, 
  Upload, CheckSquare, Calendar, LogIn, Shield, BarChart, Bot, Settings, Globe
} from 'lucide-react';
import { cn } from '../../../lib/utils/utils';

interface ActivityCardProps {
  activity: AppActivity;
  isLast?: boolean;
}

export function ActivityCard({ activity, isLast }: ActivityCardProps) {
  
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'lead_created': return Plus;
      case 'lead_updated': return Edit2;
      case 'lead_assigned': return UserPlus;
      case 'deal_won': return Trophy;
      case 'deal_lost': return AlertTriangle;
      case 'property_added': return Building;
      case 'document_uploaded': return Upload;
      case 'task_completed': return CheckSquare;
      case 'meeting_scheduled': return Calendar;
      case 'user_login': return LogIn;
      case 'permission_changed': return Shield;
      case 'report_generated': return BarChart;
      case 'ai_suggestion': return Bot;
      case 'system_backup': return Settings;
      default: return Globe;
    }
  };

  const Icon = getActivityIcon(activity.type);

  return (
    <div className="relative pl-10 py-3 group">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-[-12px] w-px bg-border/50 group-hover:bg-primary/20 transition-colors" />
      )}
      
      {/* Timeline Node */}
      <div className={cn(
        "absolute left-1.5 top-4 w-8 h-8 rounded-full border-2 border-surface flex items-center justify-center bg-surface-hover text-text-secondary shadow-sm z-10",
        activity.priority === 'high' && "bg-primary/10 text-primary border-primary/20",
        activity.priority === 'urgent' && "bg-danger/10 text-danger border-danger/20"
      )}>
        <Icon className="w-3.5 h-3.5" />
      </div>

      <div className="bg-bg border border-border/30 rounded-lg p-3 hover:border-border transition-colors">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-semibold text-text-primary">{activity.title}</span>
          <span className="text-[10px] text-text-secondary whitespace-nowrap">
            {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <p className="text-xs text-text-secondary mb-2">{activity.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-surface-hover text-text-secondary border border-border/50">
            {activity.department}
          </span>
          {activity.user && (
            <div className="flex items-center gap-1.5">
              {activity.user.avatar ? (
                <img src={activity.user.avatar} alt="User" className="w-4 h-4 rounded-full" />
              ) : (
                <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-primary">{activity.user.name.charAt(0)}</span>
                </div>
              )}
              <span className="text-[10px] text-text-secondary">{activity.user.name}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
