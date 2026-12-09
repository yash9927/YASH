import { type Lead } from "../../../mock/leads/leads";
import { Mail, Search, Paperclip, Reply, MoreHorizontal } from "lucide-react";
import { Button } from "../../../components/ui/button";

export function EmailsTab({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-brand-purple" />
          <input 
            type="text" 
            placeholder="Search emails..." 
            className="w-full pl-10 h-10 rounded-xl bg-bg border border-border/50 focus:border-brand-purple focus:outline-none text-sm transition-all"
          />
        </div>
        <Button size="sm" className="rounded-xl gap-2 h-10 bg-brand-purple text-bg hover:bg-brand-purple/90 shrink-0">
          <Mail className="w-4 h-4" /> Compose
        </Button>
      </div>

      <div className="space-y-4">
        {[1, 2].map(i => (
          <div key={i} className="bg-bg border border-border/50 rounded-xl overflow-hidden group hover:border-brand-purple/30 transition-colors">
            <div className="p-4 border-b border-border/50 bg-surface flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple font-bold text-xs">
                  {i === 1 ? 'Me' : lead.fullName.split(' ')[0][0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {i === 1 ? 'You' : lead.fullName} <span className="text-text-secondary font-normal text-xs ml-1">&lt;{i === 1 ? 'sales@rea.com' : lead.email}&gt;</span>
                  </p>
                  <p className="text-[11px] text-text-secondary">{i === 1 ? 'Yesterday, 3:15 PM' : 'Oct 20, 2023, 9:00 AM'}</p>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-text-secondary hover:bg-surface-hover rounded-lg"><Reply className="w-4 h-4" /></button>
                <button className="p-1.5 text-text-secondary hover:bg-surface-hover rounded-lg"><MoreHorizontal className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-sm font-semibold text-text-primary mb-2">Re: Commercial Property Inquiry</h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                Hi {i === 1 ? lead.fullName.split(' ')[0] : 'Sarah'},<br /><br />
                {i === 1 
                  ? "Following up on our conversation yesterday. I've attached the floor plans you requested. Let me know when you'd like to schedule a tour." 
                  : "Thanks for the information. Yes, we are definitely interested in the downtown space. Can we see the floor plans?"}
              </p>
              {i === 1 && (
                <div className="mt-4 flex gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/50 bg-surface text-xs font-medium text-text-secondary cursor-pointer hover:bg-surface-hover transition-colors">
                    <Paperclip className="w-3.5 h-3.5" />
                    floor_plans_dt.pdf
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
