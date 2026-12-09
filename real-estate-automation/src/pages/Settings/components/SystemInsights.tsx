import { Bot, Lightbulb, Activity, Database, AlertCircle, Users } from 'lucide-react';
import { mockSystemMetrics } from '../../../mock/admin/systemHealth';

export function SystemInsights() {
  return (
    <div className="w-80 flex-shrink-0 flex flex-col border-l border-border/50 h-full bg-surface hidden xl:flex relative z-10">
      
      <div className="p-4 border-b border-border/50 bg-bg/50">
        <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <Bot className="w-4 h-4 text-brand-purple" /> AI Admin Insights
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
        
        {/* Recommendation Box */}
        <div className="bg-brand-purple/10 border border-brand-purple/30 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full blur-2xl opacity-20 bg-brand-purple" />
          <h3 className="text-xs font-bold text-brand-purple uppercase tracking-wider mb-2 flex items-center gap-1.5 relative z-10">
            <Lightbulb className="w-4 h-4" /> Optimization Tip
          </h3>
          <p className="text-xs text-brand-purple/90 font-medium leading-relaxed relative z-10">
            Storage usage has increased by 15% this week. Consider archiving old document revisions to free up space.
          </p>
        </div>

        {/* Live System Stats */}
        <div>
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Live System Metrics</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-bg border border-border/50 rounded-xl p-3 flex flex-col gap-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Database</span>
              <span className="text-sm font-bold text-success flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> {mockSystemMetrics.dbStatus}
              </span>
            </div>
            <div className="bg-bg border border-border/50 rounded-xl p-3 flex flex-col gap-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">API Uptime</span>
              <span className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-500" /> {mockSystemMetrics.apiUptime}
              </span>
            </div>
            <div className="bg-bg border border-border/50 rounded-xl p-3 flex flex-col gap-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Active Users</span>
              <span className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-500" /> {mockSystemMetrics.activeUsers}
              </span>
            </div>
            <div className="bg-bg border border-border/50 rounded-xl p-3 flex flex-col gap-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Queue Jobs</span>
              <span className="text-sm font-bold text-text-primary">{mockSystemMetrics.queueJobs}</span>
            </div>
          </div>
        </div>

        {/* Alert Log */}
        <div>
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Recent Alerts</h3>
          <div className="space-y-3">
            <div className="bg-surface border border-border/50 rounded-xl p-3 flex gap-3">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-text-primary">High API Latency</p>
                <p className="text-[10px] text-text-secondary mt-0.5">Stripe webhook endpoint experienced 1200ms latency.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
