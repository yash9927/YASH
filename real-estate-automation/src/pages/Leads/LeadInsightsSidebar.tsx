import { BrainCircuit, TrendingUp, AlertCircle, Clock, CalendarDays, ArrowRight } from "lucide-react";
import { type Lead } from "../../mock/leads/leads";

export function LeadInsightsSidebar({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6">
      
      {/* AI Assistant */}
      <div className="bg-gradient-to-b from-brand-purple/10 to-surface border border-brand-purple/20 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BrainCircuit className="w-5 h-5 text-brand-purple" />
          <h3 className="font-display font-semibold text-brand-purple">AI Assistant</h3>
        </div>
        
        <div className="space-y-3">
          <div className="bg-bg/50 rounded-xl p-3 border border-border/50">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <p className="text-xs font-bold text-text-primary">High Conversion Probability</p>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Based on recent interactions, {lead.fullName.split(' ')[0]} has an 85% chance of converting. Recommended next step: Schedule a demo.
            </p>
          </div>

          <div className="bg-bg/50 rounded-xl p-3 border border-border/50">
            <div className="flex items-center gap-2 mb-1.5">
              <Clock className="w-4 h-4 text-amber-500" />
              <p className="text-xs font-bold text-text-primary">Best Time to Contact</p>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Historical data suggests emails opened between 2:00 PM and 4:00 PM EST.
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-text-primary">Upcoming</h3>
          <button className="text-xs font-medium text-brand-purple hover:text-brand-magenta transition-colors">
            View All
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface-hover border border-border/50 flex items-center justify-center shrink-0 mt-0.5">
              <CalendarDays className="w-4 h-4 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Follow up call</p>
              <p className="text-[11px] text-text-secondary mt-0.5">Today at 2:00 PM</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-danger/10 border border-danger/20 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4 text-danger" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Send Proposal</p>
              <p className="text-[11px] text-danger font-medium mt-0.5">Overdue by 2 days</p>
            </div>
          </div>
        </div>
        
        <button className="w-full mt-4 py-2 border border-border/50 rounded-xl text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors flex items-center justify-center gap-1.5">
          Add Reminder <ArrowRight className="w-3 h-3" />
        </button>
      </div>

    </div>
  );
}
