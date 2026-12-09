import { toast } from 'sonner';
import { useState } from 'react';
import { AlertCircle, Target, Lightbulb, X, ArrowRight } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiRecommendations } from '../../mock/ai/mockData';
import type { AIRecommendation } from '../../mock/ai/types';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils/utils';

export function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(mockAiRecommendations);

  const handleDismiss = (id: string) => {
    setRecommendations(prev => prev.filter(r => r.id !== id));
    toast('');
  };

  const handleAction = (rec: AIRecommendation) => {
    console.log(`Toast: Action triggered: ${rec.actionText}`);
  };

  const getPriorityConfig = (priority: string) => {
    switch(priority) {
      case 'High': return { icon: AlertCircle, color: 'text-danger', bg: 'bg-danger/10', border: 'border-danger/20' };
      case 'Medium': return { icon: Target, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' };
      case 'Opportunity': return { icon: Lightbulb, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' };
      default: return { icon: AlertCircle, color: 'text-text-secondary', bg: 'bg-surface', border: 'border-border' };
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Recommendations" 
        description="Actionable insights generated from lead and conversation activity."
      />

      <div className="max-w-4xl space-y-4 mb-10">
        <AnimatePresence>
          {recommendations.map((rec) => {
            const config = getPriorityConfig(rec.type);
            const Icon = config.icon;
            
            return (
              <motion.div
                key={rec.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className={cn(
                  "bg-surface border rounded-xl p-5 shadow-sm relative overflow-hidden group",
                  config.border
                )}
              >
                <div className="flex gap-4 items-start">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-1", config.bg, config.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 pr-10">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={cn("text-[10px] uppercase font-bold px-2 py-0.5 rounded", config.bg, config.color)}>
                        {rec.type === 'High' ? 'High Priority' : rec.type === 'Medium' ? 'Medium Priority' : 'Opportunity'}
                      </span>
                      <h4 className="font-bold text-text-primary text-base">{rec.title}</h4>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                      {rec.description}
                    </p>
                    <button 
                      onClick={() => handleAction(rec)}
                      className="flex items-center gap-2 px-4 py-2 bg-bg border border-border text-text-primary text-sm font-bold rounded-lg hover:bg-surface-hover hover:border-primary/50 transition-colors"
                    >
                      {rec.actionText}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => handleDismiss(rec.id)}
                  className="absolute top-4 right-4 p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {recommendations.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="p-10 text-center bg-surface border border-border/50 rounded-xl"
          >
            <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg text-text-primary mb-2">You're all caught up!</h3>
            <p className="text-text-secondary">AI will generate new recommendations as leads interact with the system.</p>
          </motion.div>
        )}
      </div>

    </ContentContainer>
  );
}
