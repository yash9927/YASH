
import type { AppActivity } from '../../../mock/notifications/types';
import { ActivityCard } from './ActivityCard';

interface ActivityTimelineProps {
  activities: AppActivity[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  // Simple grouping by date (Today, Yesterday, Earlier)
  // For the mock, we'll just put them all in "Recent Activity"
  return (
    <div className="bg-surface border border-border/50 rounded-xl shadow-[var(--shadow-card)] flex flex-col h-[500px]">
      <div className="p-4 border-b border-border/50 sticky top-0 bg-surface/80 backdrop-blur-md z-10 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Activity Timeline</h3>
        <span className="text-xs font-medium text-text-secondary bg-surface-hover px-2 py-0.5 rounded-full border border-border/50">
          Live
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="space-y-0">
          {activities.map((activity, idx) => (
            <ActivityCard 
              key={activity.id} 
              activity={activity} 
              isLast={idx === activities.length - 1} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
