import dayjs from 'dayjs';
import { AlertCircle, TrendingUp, Calendar as CalIcon } from 'lucide-react';
import { type CalendarEvent } from '../../../mock/calendar/events';

export function CalendarRightPanel({ events, currentDate }: { events: CalendarEvent[], currentDate: Date }) {
  
  // Filter for today's upcoming meetings
  const todayEvents = events
    .filter(e => dayjs(e.start).isSame(currentDate, 'day') && new Date(e.start) > new Date())
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

  return (
    <div className="w-80 shrink-0 flex flex-col gap-6 hidden 2xl:flex overflow-y-auto">
      
      {/* Upcoming */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
          <CalIcon className="w-4 h-4 text-brand-purple" /> Upcoming Today
        </h3>
        
        {todayEvents.length === 0 ? (
          <div className="text-center py-6 text-text-secondary">
            <p className="text-sm">No upcoming meetings today.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {todayEvents.slice(0, 3).map(evt => (
              <div key={evt.id} className="flex gap-3 relative before:absolute before:-left-[5px] before:top-1.5 before:w-2.5 before:h-2.5 before:bg-brand-purple before:rounded-full before:border-2 before:border-surface">
                <div className="w-px bg-border/50 absolute left-[-1px] top-4 bottom-[-16px]" />
                <div className="flex-1 ml-4 bg-bg border border-border/50 rounded-xl p-3 shadow-sm">
                  <p className="text-xs font-bold text-brand-purple mb-1">{dayjs(evt.start).format('h:mm A')}</p>
                  <p className="text-sm font-semibold text-text-primary mb-1 leading-tight">{evt.title}</p>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="truncate">{evt.customer || evt.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Assistant */}
      <div className="bg-gradient-to-br from-brand-purple/5 to-bg border border-brand-purple/20 rounded-[24px] p-5 shadow-soft relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-3xl -z-10" />
        <h3 className="text-xs font-semibold text-brand-purple uppercase tracking-wider mb-4 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> AI Scheduling Insights
        </h3>
        
        <div className="space-y-3">
          <div className="bg-surface/80 backdrop-blur-sm border border-border/50 rounded-xl p-3">
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">Conflict Risk</p>
            <p className="text-sm font-medium text-text-primary leading-tight">
              Tight 10-minute gap between <span className="text-brand-purple font-semibold">Penthouse Viewing</span> and <span className="text-brand-purple font-semibold">Team Sync</span>.
            </p>
          </div>
          
          <div className="bg-surface/80 backdrop-blur-sm border border-border/50 rounded-xl p-3">
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-500" /> Optimal Follow-up
            </p>
            <p className="text-sm font-medium text-text-primary leading-tight">
              Recommend scheduling a check-in with <span className="font-semibold">Michael Chang</span> tomorrow based on engagement score.
            </p>
            <button className="mt-2 text-xs font-bold text-brand-purple bg-brand-purple/10 px-3 py-1.5 rounded-lg hover:bg-brand-purple/20 transition-colors">
              Schedule Now
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
