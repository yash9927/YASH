import { type DealAIInsight } from '../../../mock/deals/dealRelations';
import { Sparkles, Lightbulb } from 'lucide-react';

export function AISidePanel({ insights }: { insights: DealAIInsight | null }) {
  if (!insights) return null;

  return (
    <div className="bg-surface border border-brand-purple/20 rounded-[24px] p-6 shadow-[0_0_20px_rgba(139,92,246,0.05)]">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-brand-purple" />
        <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">AI Deal Insights</h3>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center bg-bg border border-border/50 rounded-xl p-4">
          <span className="text-sm font-medium text-text-secondary">Health Score</span>
          <div className="flex items-center gap-2">
            <span className={`text-lg font-bold ${insights.healthScore > 80 ? 'text-success' : 'text-amber-500'}`}>
              {insights.healthScore}
            </span>
            <span className="text-xs text-text-secondary">/ 100</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-amber-500" /> Next Best Action
          </h4>
          <div className="bg-bg border border-amber-500/20 rounded-xl p-3 text-sm text-text-primary">
            {insights.nextBestAction}
          </div>
        </div>

        {insights.upsellOpportunities.length > 0 && (
          <div>
            <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Upsell Opportunities</h4>
            <ul className="space-y-2">
              {insights.upsellOpportunities.map((opp, i) => (
                <li key={i} className="text-sm text-text-primary flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-purple mt-1.5" />
                  {opp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
