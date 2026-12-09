import { BrainCircuit, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';
import { type Conversation } from '../../../mock/conversations/conversations';

export function AIAssistantPanel({ conv }: { conv: Conversation }) {
  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <BrainCircuit className="w-5 h-5 text-brand-purple" />
        <h3 className="font-display font-semibold text-text-primary tracking-tight">AI Assistant</h3>
      </div>

      <div className="space-y-4">
        {/* Sentiment & Intent */}
        <div className="bg-surface border border-border/50 rounded-[16px] p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Buying Intent</span>
            <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-0.5 rounded text-[10px] font-bold">
              <TrendingUp className="w-3 h-3" /> High
            </div>
          </div>
          <p className="text-sm text-text-primary leading-relaxed">
            Customer showed strong interest in <span className="font-semibold text-brand-purple">{conv.propertyInterested}</span>. Mentioned budget aligns with asking price.
          </p>
        </div>

        {/* Suggested Reply */}
        <div className="bg-brand-purple/5 border border-brand-purple/20 rounded-[16px] p-4 shadow-sm relative group cursor-pointer hover:border-brand-purple/40 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-brand-purple" />
            <span className="text-xs font-semibold text-brand-purple">Suggested Reply</span>
          </div>
          <p className="text-[13px] text-text-primary leading-relaxed opacity-90">
            "I'd be happy to arrange a viewing for the {conv.propertyInterested}. I have availability this Thursday at 2 PM or Friday at 10 AM. Would either of those work for you?"
          </p>
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="bg-brand-purple text-white text-[10px] px-2 py-1 rounded font-bold">Use</span>
          </div>
        </div>

        {/* Risk Alerts */}
        <div className="bg-surface border border-border/50 rounded-[16px] p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-text-primary">Risk Detection</span>
          </div>
          <p className="text-[13px] text-text-secondary leading-relaxed">
            No risks detected. Customer responds quickly and requirements are clear.
          </p>
        </div>

      </div>
    </div>
  );
}
