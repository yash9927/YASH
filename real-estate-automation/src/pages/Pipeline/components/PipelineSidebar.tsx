import { BrainCircuit, TrendingUp, AlertCircle, CalendarDays, DollarSign, Target, Briefcase } from "lucide-react";
import { type Lead } from "../../../mock/leads/leads";

export function PipelineSidebar({ totalLeads, columns }: { totalLeads: number, columns: Record<string, Lead[]> }) {
  
  // Quick calculations for mock insights
  const totalValue = Object.values(columns).flat().reduce((sum, l) => sum + l.dealValue, 0);
  const wonValue = (columns['Won'] || []).reduce((sum, l) => sum + l.dealValue, 0);
  const openDeals = totalLeads - (columns['Lost']?.length || 0) - (columns['Won']?.length || 0);

  return (
    <div className="space-y-6">
      
      {/* Analytics Summary */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft space-y-4 hover:shadow-md transition-all">
        <h3 className="font-display font-semibold text-text-primary mb-2">Pipeline Summary</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-1.5 text-text-secondary mb-1">
              <DollarSign className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Total Value</span>
            </div>
            <p className="text-lg font-bold text-text-primary">${(totalValue / 1000000).toFixed(1)}M</p>
          </div>
          
          <div className="p-3 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-1.5 text-text-secondary mb-1">
              <Target className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Won Value</span>
            </div>
            <p className="text-lg font-bold text-emerald-500">${(wonValue / 1000000).toFixed(1)}M</p>
          </div>
          
          <div className="p-3 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-1.5 text-text-secondary mb-1">
              <Briefcase className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Open Deals</span>
            </div>
            <p className="text-lg font-bold text-text-primary">{openDeals}</p>
          </div>

          <div className="p-3 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-1.5 text-text-secondary mb-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Win Rate</span>
            </div>
            <p className="text-lg font-bold text-text-primary">
               {totalLeads > 0 ? Math.round(((columns['Won']?.length || 0) / totalLeads) * 100) : 0}%
            </p>
          </div>
        </div>
      </div>

      {/* AI Assistant */}
      <div className="bg-gradient-to-b from-brand-purple/5 to-surface border border-brand-purple/20 rounded-[24px] p-5 shadow-soft hover:shadow-md transition-all">
        <div className="flex items-center gap-2 mb-4">
          <BrainCircuit className="w-5 h-5 text-brand-purple" />
          <h3 className="font-display font-semibold text-brand-purple">AI Insights</h3>
        </div>
        
        <div className="space-y-3">
          <div className="bg-bg/50 rounded-xl p-3 border border-border/50 hover:border-brand-purple/30 transition-colors cursor-pointer group">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-text-primary">High Probability Deal</p>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              <strong>Stark Industries</strong> in the Negotiation stage has shown strong buying signals. Suggested action: Send final ROI analysis.
            </p>
          </div>

          <div className="bg-bg/50 rounded-xl p-3 border border-danger/20 hover:border-danger/40 transition-colors cursor-pointer group">
            <div className="flex items-center gap-2 mb-1.5">
              <AlertCircle className="w-4 h-4 text-danger group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-danger">Deal At Risk</p>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              No communication with <strong>Wayne Enterprises</strong> in 14 days. Probability of closing dropped by 25%.
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Follow-ups */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft hover:shadow-md transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-text-primary">Urgent Follow-ups</h3>
        </div>

        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-hover transition-colors border border-transparent hover:border-border/50 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center shrink-0 mt-0.5">
                <CalendarDays className="w-4 h-4 text-brand-purple" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{i === 1 ? 'Acme Corp' : 'Globex'}</p>
                <p className="text-[11px] text-text-secondary mt-0.5 line-clamp-1">Follow up on initial proposal and pricing tier.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
