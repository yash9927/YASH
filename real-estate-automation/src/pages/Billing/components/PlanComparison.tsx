
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { PricingPlan } from '../../../mock/billing/types';
import { cn } from '../../../lib/utils/utils';

interface PlanComparisonProps {
  plans: PricingPlan[];
  currentPlanId: string;
  billingCycle: 'monthly' | 'annual';
  onCycleChange: (cycle: 'monthly' | 'annual') => void;
  onSelectPlan: (plan: PricingPlan) => void;
}

export function PlanComparison({ plans, currentPlanId, billingCycle, onCycleChange, onSelectPlan }: PlanComparisonProps) {
  return (
    <div className="space-y-8">
      {/* Toggle */}
      <div className="flex flex-col items-center justify-center">
        <div className="flex items-center p-1 bg-surface border border-border/50 rounded-lg">
          <button
            onClick={() => onCycleChange('monthly')}
            className={cn(
              "px-6 py-2 rounded-md text-sm font-medium transition-all duration-300",
              billingCycle === 'monthly' ? "bg-bg text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => onCycleChange('annual')}
            className={cn(
              "px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center gap-2",
              billingCycle === 'annual' ? "bg-bg text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
            )}
          >
            Annually <span className="text-[10px] font-bold text-success bg-success/10 px-1.5 py-0.5 rounded">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {plans.map(plan => {
          const isCurrent = plan.id === currentPlanId;
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
          
          return (
            <div 
              key={plan.id}
              className={cn(
                "relative bg-surface border rounded-xl p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1",
                plan.isRecommended ? "border-primary shadow-[var(--shadow-card)]" : "border-border/50 shadow-sm",
                isCurrent && "bg-primary/5 border-primary/30"
              )}
            >
              {plan.isRecommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-bg text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Recommended
                </div>
              )}
              
              <h3 className="text-lg font-bold text-text-primary">{plan.name}</h3>
              <p className="text-xs text-text-secondary mt-1 min-h-[32px]">{plan.description}</p>
              
              <div className="mt-4 mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-text-primary">
                    <motion.span key={price} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>${price}</motion.span>
                  </span>
                  <span className="text-sm text-text-secondary">/ mo</span>
                </div>
                {billingCycle === 'annual' && (
                  <p className="text-[10px] text-success font-medium mt-1">Billed annually (${price * 12}/yr)</p>
                )}
              </div>

              <div className="space-y-3 flex-1 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Users</span>
                  <span className="font-medium text-text-primary">{plan.users}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Storage</span>
                  <span className="font-medium text-text-primary">{plan.storage}GB</span>
                </div>
                <div className="flex items-center justify-between text-sm border-b border-border/50 pb-3">
                  <span className="text-text-secondary">API Requests</span>
                  <span className="font-medium text-text-primary">{plan.apiRequests.toLocaleString()}/mo</span>
                </div>
                
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className={cn("w-4 h-4", feature.included ? "text-primary" : "text-text-secondary/30")} />
                    <span className={cn("text-sm", feature.included ? "text-text-primary" : "text-text-secondary line-through opacity-50")}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => !isCurrent && onSelectPlan(plan)}
                disabled={isCurrent}
                className={cn(
                  "w-full py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isCurrent 
                    ? "bg-bg text-primary border border-primary/20 cursor-default" 
                    : plan.isRecommended 
                      ? "bg-primary text-bg hover:bg-primary-hover"
                      : "bg-surface-hover text-text-primary border border-border hover:bg-border/50"
                )}
              >
                {isCurrent ? 'Current Plan' : 'Select Plan'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
