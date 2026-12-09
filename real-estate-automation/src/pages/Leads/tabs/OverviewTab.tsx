import { type Lead } from "../../../mock/leads/leads";
import { Building2, Briefcase, Hash, Link as LinkIcon, DollarSign, Target, Activity } from "lucide-react";

export function OverviewTab({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Deal Information */}
      <section>
        <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Deal Information</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-2 text-text-secondary mb-2">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-semibold">Deal Value</span>
            </div>
            <p className="text-xl font-bold text-text-primary">${lead.dealValue.toLocaleString()}</p>
          </div>
          
          <div className="p-4 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-2 text-text-secondary mb-2">
              <Target className="w-4 h-4" />
              <span className="text-xs font-semibold">Pipeline</span>
            </div>
            <p className="text-xl font-bold text-text-primary">{lead.pipelineStage}</p>
          </div>
          
          <div className="p-4 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-2 text-text-secondary mb-2">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-semibold">Source</span>
            </div>
            <p className="text-xl font-bold text-text-primary">{lead.source}</p>
          </div>

          <div className="p-4 bg-bg rounded-xl border border-border/50">
            <div className="flex items-center gap-2 text-text-secondary mb-2">
              <Building2 className="w-4 h-4" />
              <span className="text-xs font-semibold">Industry</span>
            </div>
            <p className="text-xl font-bold text-text-primary truncate">{lead.industry}</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section>
        <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">About {lead.company}</h3>
        <div className="p-5 bg-bg rounded-xl border border-border/50">
          <p className="text-sm text-text-secondary leading-relaxed">
            {lead.company} is a leading player in the {lead.industry} industry, currently exploring solutions to optimize their operations. 
            They were sourced via {lead.source} and have shown significant interest during initial discovery. 
            The current pipeline stage is {lead.pipelineStage}, with a projected deal value of ${lead.dealValue.toLocaleString()}.
          </p>
          <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-4">
             <div className="flex items-center gap-2 text-sm text-text-secondary">
               <Briefcase className="w-4 h-4" /> Company Size: 50-200
             </div>
             <div className="flex items-center gap-2 text-sm text-text-secondary">
               <Hash className="w-4 h-4" /> Tax ID: pending
             </div>
             <div className="flex items-center gap-2 text-sm text-text-secondary">
               <LinkIcon className="w-4 h-4" /> LinkedIn Profile
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
