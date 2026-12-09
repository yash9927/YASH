import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { mockAIInsights } from "../../mock/dashboard/notifications";

export function AIInsights() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
      className="bg-surface border border-border/50 rounded-[24px] shadow-soft overflow-hidden relative group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-brand-purple/20 transition-colors duration-500" />
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-purple to-brand-magenta text-white flex items-center justify-center shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-display font-semibold text-text-primary">AI Insights</h2>
        </div>

        <div className="space-y-3">
          {mockAIInsights.map((insight, i) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.7 + (i * 0.1) }}
              className={`p-4 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer group/item ${
                insight.isUrgent 
                  ? 'bg-amber-500/5 border-amber-500/20 hover:bg-amber-500/10' 
                  : 'bg-bg border-border/50 hover:bg-surface-hover hover:border-border'
              }`}
            >
              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${insight.isUrgent ? 'bg-amber-500 animate-pulse' : 'bg-brand-purple'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary leading-snug mb-2">{insight.message}</p>
                <div className="flex items-center gap-1 text-xs font-semibold text-brand-purple group-hover/item:text-brand-magenta transition-colors">
                  <span>{insight.action}</span>
                  <ArrowRight className="w-3 h-3 group-hover/item:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
