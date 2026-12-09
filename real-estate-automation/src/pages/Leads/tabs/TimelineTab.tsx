import { type Lead } from "../../../mock/leads/leads";
import { Mail, Phone, Calendar, CheckCircle2, MessageSquare } from "lucide-react";

export function TimelineTab({ lead }: { lead: Lead }) {
  const events = [
    { type: 'note', title: 'Note Added', desc: 'Discussed initial requirements.', date: 'Today, 10:30 AM', icon: MessageSquare, color: 'text-brand-purple bg-brand-purple/10' },
    { type: 'email', title: 'Email Sent', desc: 'Sent proposal PDF.', date: 'Yesterday, 3:15 PM', icon: Mail, color: 'text-blue-500 bg-blue-500/10' },
    { type: 'call', title: 'Discovery Call', desc: 'Completed 30m discovery call.', date: 'Oct 24, 2023', icon: Phone, color: 'text-emerald-500 bg-emerald-500/10' },
    { type: 'meeting', title: 'Meeting Scheduled', desc: 'Demo scheduled for next week.', date: 'Oct 23, 2023', icon: Calendar, color: 'text-amber-500 bg-amber-500/10' },
    { type: 'status', title: 'Status Changed', desc: 'Moved from New to Contacted.', date: 'Oct 22, 2023', icon: CheckCircle2, color: 'text-text-secondary bg-surface-hover' },
  ];

  return (
    <div className="space-y-6 relative pl-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="absolute left-[27px] top-4 bottom-4 w-px bg-border/50" />
      
      {events.map((event, i) => (
        <div key={i} className="flex gap-4 relative">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 border-4 border-surface ${event.color}`}>
            <event.icon className="w-4 h-4" />
          </div>
          <div className="flex-1 bg-bg border border-border/50 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-text-primary text-sm">{event.title}</h4>
              <span className="text-xs text-text-secondary">{event.date}</span>
            </div>
            <p className="text-sm text-text-secondary">{event.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
