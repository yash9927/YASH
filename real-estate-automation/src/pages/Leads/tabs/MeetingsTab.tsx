import { type Lead } from "../../../mock/leads/leads";
import { Calendar as Video, Clock, User, MoreHorizontal, Plus } from "lucide-react";
import { Button } from "../../../components/ui/button";

export function MeetingsTab({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-text-primary">Upcoming Meetings</h3>
        <Button size="sm" variant="outline" className="rounded-xl gap-2 h-9">
          <Plus className="w-4 h-4" /> Schedule Meeting
        </Button>
      </div>

      <div className="bg-bg border border-border/50 rounded-xl p-4 flex gap-4 group hover:border-brand-purple/50 transition-colors">
        <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-surface border border-border/50 shrink-0">
          <span className="text-[10px] text-danger font-bold uppercase tracking-widest">Oct</span>
          <span className="text-2xl font-display font-bold text-text-primary leading-none mt-1">27</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4 className="text-sm font-semibold text-text-primary mb-1 truncate">Platform Demo & Technical Review</h4>
            <button className="p-1 text-text-secondary hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal className="w-4 h-4" /></button>
          </div>
          <div className="flex items-center gap-4 text-xs text-text-secondary mt-2">
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 10:00 AM - 11:00 AM EST</span>
            <span className="flex items-center gap-1.5"><Video className="w-3.5 h-3.5" /> Google Meet</span>
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Sarah Jenkins</span>
          </div>
          <div className="mt-3 flex gap-2">
            <Button size="sm" className="h-7 text-xs bg-brand-purple text-bg rounded-lg">Join Meeting</Button>
            <Button size="sm" variant="outline" className="h-7 text-xs rounded-lg">Reschedule</Button>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-text-primary mt-8 mb-4">Past Meetings</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-surface-hover rounded-xl border border-border/50 opacity-70">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface flex flex-col items-center justify-center border border-border/50">
              <span className="text-[8px] font-bold uppercase text-text-secondary">Oct</span>
              <span className="text-sm font-bold text-text-secondary leading-none">24</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-secondary">Initial Discovery Call</p>
              <p className="text-xs text-text-secondary mt-0.5">Completed • 30 mins</p>
            </div>
          </div>
          <Button size="sm" variant="outline" className="h-7 text-xs rounded-lg">View Notes</Button>
        </div>
      </div>
    </div>
  );
}
