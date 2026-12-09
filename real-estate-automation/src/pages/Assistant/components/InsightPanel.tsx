import { TrendingUp, Activity } from 'lucide-react';
import { mockAiInsights } from '../../../mock/assistant/aiInsights';
import { ForecastCharts } from './ForecastCharts';
import { NotificationWidget } from './NotificationWidget';

export function InsightPanel() {
  return (
    <div className="w-80 flex-shrink-0 flex flex-col border-l border-border/50 h-full hidden xl:flex bg-surface">
      <div className="p-4 border-b border-border/50 bg-bg/50">
        <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <Activity className="w-4 h-4 text-brand-purple" /> AI Dashboard
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        
        {/* Pipeline Health Score */}
        <div className="bg-bg border border-border/50 rounded-2xl p-4 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-success/10 rounded-full blur-xl group-hover:bg-success/20 transition-colors" />
          <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Pipeline Health</p>
          <div className="flex items-end gap-2">
            <h3 className="text-3xl font-display font-bold text-success leading-none">{mockAiInsights.pipelineHealth}</h3>
            <span className="text-xs font-bold text-success bg-success/10 px-1.5 py-0.5 rounded-md mb-0.5">/ 100</span>
          </div>
          <p className="text-[10px] text-text-secondary mt-2">Strong pipeline. 2 deals closing this week.</p>
        </div>

        {/* Revenue Forecast Chart */}
        <div>
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-brand-purple" /> Q2-Q3 Forecast
          </h3>
          <div className="bg-bg border border-border/50 rounded-2xl p-3 shadow-sm">
            <ForecastCharts />
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-border/50">
              <span className="text-xs text-text-secondary">Projected Q3</span>
              <span className="text-sm font-bold text-text-primary">$12.5M</span>
            </div>
          </div>
        </div>

        {/* Notifications & Action Items */}
        <NotificationWidget />

      </div>
    </div>
  );
}
