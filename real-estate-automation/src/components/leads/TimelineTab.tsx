import { mockLeadTimeline } from "../../mock/leads/leadTimeline";
import { Mail, Phone, CheckSquare, Edit3, Calendar } from "lucide-react";

export function TimelineTab({ leadId }: { leadId: string }) {
  const events = mockLeadTimeline[leadId] || [];

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-text-secondary">
        <p>No activity yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent pt-4">
      {events.map((event, _i) => (
        <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          {/* Timeline Icon */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-surface bg-bg shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 text-brand-purple">
            {event.type === 'EmailSent' && <Mail className="w-4 h-4" />}
            {event.type === 'Call' && <Phone className="w-4 h-4" />}
            {event.type === 'TaskCompleted' && <CheckSquare className="w-4 h-4" />}
            {event.type === 'NoteAdded' && <Edit3 className="w-4 h-4" />}
            {event.type === 'Meeting' && <Calendar className="w-4 h-4" />}
            {event.type === 'StatusChange' && <div className="w-2 h-2 rounded-full bg-brand-purple" />}
          </div>
          
          {/* Content Box */}
          <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-surface border border-border/50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold text-brand-purple uppercase tracking-wider">{event.type}</span>
              <span className="text-xs text-text-secondary">{new Date(event.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short'})}</span>
            </div>
            <h4 className="text-sm font-semibold text-text-primary mb-1">{event.title}</h4>
            {event.description && <p className="text-sm text-text-secondary mb-3">{event.description}</p>}
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border/50">
              <div className="w-5 h-5 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center text-[8px] font-bold">
                {event.actor.split(' ').map(n=>n[0]).join('')}
              </div>
              <span className="text-xs font-medium text-text-secondary">{event.actor}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
