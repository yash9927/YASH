import { AlertTriangle, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { mockAiInsights } from '../../../mock/assistant/aiInsights';

export function NotificationWidget() {
  return (
    <div className="space-y-4">
      {/* Risk Alerts */}
      {mockAiInsights.riskAlerts.length > 0 && (
        <div className="bg-danger/5 border border-danger/20 rounded-2xl p-4">
          <h3 className="text-xs font-bold text-danger uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Risk Alerts
          </h3>
          <div className="space-y-2">
            {mockAiInsights.riskAlerts.map(alert => (
              <div key={alert.id} className="flex gap-2 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-danger mt-1.5 shrink-0" />
                <p className="text-xs text-danger/90 font-medium leading-relaxed">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Urgent Tasks */}
      <div>
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-500" /> Urgent Tasks
        </h3>
        <div className="space-y-2">
          {mockAiInsights.urgentTasks.map(task => (
            <div key={task.id} className="bg-bg border border-border/50 rounded-xl p-3 hover:border-brand-purple/30 transition-colors group cursor-pointer">
              <p className="text-sm font-semibold text-text-primary group-hover:text-brand-purple transition-colors line-clamp-1">{task.title}</p>
              <p className="text-[10px] text-text-secondary mt-1">{task.due}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Meetings */}
      <div>
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <CalendarIcon className="w-4 h-4 text-brand-purple" /> Upcoming Meetings
        </h3>
        <div className="space-y-2">
          {mockAiInsights.upcomingMeetings.map(meeting => (
            <div key={meeting.id} className="bg-bg border border-border/50 rounded-xl p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-purple/10 text-brand-purple flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] font-bold uppercase">{meeting.time.split(',')[0]}</span>
                <span className="text-xs font-bold">{meeting.time.split(',')[1].trim()}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary line-clamp-1">{meeting.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
