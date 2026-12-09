
import type { PricingPlan, Subscription } from '../../../mock/billing/types';
import { Check, Settings, ArrowUpCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CurrentPlanCardProps {
  plan: PricingPlan;
  subscription: Subscription;
}

export function CurrentPlanCard({ plan, subscription }: CurrentPlanCardProps) {
  const navigate = useNavigate();

  const price = subscription.cycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
  const renewalDate = new Date(subscription.currentPeriodEnd).toLocaleDateString();

  return (
    <div className="bg-surface border border-primary/20 rounded-xl p-6 shadow-[var(--shadow-card)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
      
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-bold text-text-primary">{plan.name} Plan</h2>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-1 rounded-md border border-primary/20">
              Active
            </span>
          </div>
          <p className="text-sm text-text-secondary mb-6">{plan.description}</p>
          
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-3xl font-bold text-text-primary">${price}</span>
            <span className="text-sm text-text-secondary">/ {subscription.cycle}</span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-sm text-text-secondary">Up to {plan.users} users</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-sm text-text-secondary">{plan.storage}GB Storage</span>
            </div>
            {plan.features.filter(f => f.included).slice(0, 4).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span className="text-sm text-text-secondary">{feature.name}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-secondary font-medium">
            Next payment of ${price} due on {renewalDate}.
          </p>
        </div>

        <div className="flex flex-col gap-3 min-w-[200px]">
          <button 
            onClick={() => navigate('/app/billing/subscription')}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-bg font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <ArrowUpCircle className="w-4 h-4" />
            Change Plan
          </button>
          <button 
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-bg border border-border text-text-primary font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Settings className="w-4 h-4 text-text-secondary" />
            Manage Users
          </button>
          <button 
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-danger/5 text-danger font-medium rounded-lg hover:bg-danger/10 transition-colors mt-4"
          >
            <XCircle className="w-4 h-4" />
            Cancel Subscription
          </button>
        </div>
      </div>
    </div>
  );
}
