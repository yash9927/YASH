import { Sparkles, ArrowRight, TrendingUp } from "lucide-react";

export function AIInsightsCard() {
  return (
    <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </div>
        <h3 className="font-display font-semibold text-text-primary">AI Insights</h3>
      </div>
      
      <div className="space-y-4">
        <div className="p-3 bg-brand-purple/5 border border-brand-purple/10 rounded-xl">
          <p className="text-sm font-medium text-text-primary mb-1">Highest Value Lead</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Emma Watson (Vanguard)</span>
            <span className="text-sm font-bold text-brand-purple">$250k</span>
          </div>
        </div>

        <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
          <p className="text-sm font-medium text-text-primary mb-1">Needs Follow-up</p>
          <p className="text-xs text-text-secondary leading-relaxed">
            3 High priority leads haven't been contacted in over 7 days.
          </p>
          <button className="mt-2 text-xs font-semibold text-amber-600 flex items-center gap-1 hover:text-amber-700 transition-colors">
            View Leads <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
          <p className="text-sm font-medium text-text-primary mb-1">Conversion Prediction</p>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-text-secondary">85% probability for Nexus Tech</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TodayFollowUps() {
  return (
    <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-text-primary">Today's Tasks</h3>
        <span className="px-2 py-0.5 rounded-full bg-brand-purple/10 text-brand-purple text-[10px] font-bold">5</span>
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-bg/50 transition-colors cursor-pointer border border-transparent hover:border-border/50">
            <input type="checkbox" className="mt-1 rounded border-border/50 text-brand-purple focus:ring-brand-purple/30 bg-bg cursor-pointer" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-primary truncate">Call James Wilson</p>
              <p className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold mt-0.5">2:00 PM • Follow up</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UpcomingMeetings() {
  return (
    <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-text-primary">Meetings</h3>
        <button className="text-xs font-medium text-brand-purple hover:text-brand-magenta transition-colors">View All</button>
      </div>
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-bg border border-border/50 shrink-0">
            <span className="text-[10px] text-danger font-bold uppercase">Oct</span>
            <span className="text-lg font-display font-bold text-text-primary leading-none mt-0.5">27</span>
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <p className="text-sm font-semibold text-text-primary truncate">Property Tour</p>
            <p className="text-xs text-text-secondary truncate">10:00 AM • with Emma Watson</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RightSidePanel() {
  return (
    <div className="flex flex-col gap-6 sticky top-0 h-[calc(100vh-2rem)] overflow-y-auto pb-8 pr-2 custom-scrollbar">
      <AIInsightsCard />
      <TodayFollowUps />
      <UpcomingMeetings />
    </div>
  );
}
