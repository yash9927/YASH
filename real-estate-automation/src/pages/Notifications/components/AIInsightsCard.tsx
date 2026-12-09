
import { Bot, AlertTriangle, ArrowRight, Check } from 'lucide-react';


export function AIInsightsCard() {
  return (
    <div className="bg-surface border border-border/50 rounded-xl shadow-[var(--shadow-card)] overflow-hidden flex flex-col mt-4">
      <div className="p-4 border-b border-border/50 bg-primary/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-text-primary">AI Smart Insights</h3>
        </div>
        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
      </div>
      <div className="p-4 space-y-3">
        
        {/* Insight 1 */}
        <div className="bg-bg border border-border/50 rounded-lg p-3 group hover:border-primary/30 transition-colors cursor-pointer">
          <div className="flex gap-2 items-start">
            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-text-primary">Risk Alert: High Value Deal</h4>
              <p className="text-[11px] text-text-secondary mt-1 line-clamp-2">
                Communication with Michael Scott has dropped 80% this week. Suggest scheduling a call to prevent churn.
              </p>
              <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-[10px] font-medium text-bg bg-primary px-2 py-1 rounded hover:bg-primary-hover flex items-center gap-1">
                  Draft Check-in <ArrowRight className="w-3 h-3" />
                </button>
                <button className="text-[10px] font-medium text-text-secondary hover:text-text-primary px-2 py-1 flex items-center gap-1">
                  Dismiss <Check className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Insight 2 */}
        <div className="bg-bg border border-border/50 rounded-lg p-3 group hover:border-primary/30 transition-colors cursor-pointer">
          <div className="flex gap-2 items-start">
            <Bot className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-text-primary">Follow-up Opportunity</h4>
              <p className="text-[11px] text-text-secondary mt-1 line-clamp-2">
                2 leads assigned today have not been contacted within the 4-hour SLA.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
