import { useState } from 'react';
import { mockPlans } from '../../mock/billing/plans';
import { mockSubscription } from '../../mock/billing/subscription';
import type { PricingPlan, Subscription } from '../../mock/billing/types';
import { PlanComparison } from './components/PlanComparison';
import { UpgradeModal } from './components/UpgradeModal';
import { CancelSubscriptionModal } from './components/CancelSubscriptionModal';
import { XCircle } from 'lucide-react';

export function SubscriptionPage() {
  const [subscription, setSubscription] = useState<Subscription>(mockSubscription);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  const currentPlan = mockPlans.find(p => p.id === subscription.planId)!;

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsUpgradeModalOpen(true);
  };

  const handleConfirmPlanChange = () => {
    if (selectedPlan) {
      setSubscription(prev => ({
        ...prev,
        planId: selectedPlan.id,
        cycle: billingCycle
      }));
      setIsUpgradeModalOpen(false);
      console.log(`Toast: Successfully changed plan to ${selectedPlan.name}`);
    }
  };

  const handleConfirmCancel = (reason: string) => {
    setSubscription(prev => ({
      ...prev,
      status: 'canceled',
      cancelAtPeriodEnd: true
    }));
    setIsCancelModalOpen(false);
    console.log(`Toast: Subscription canceled. Reason: ${reason}`);
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* Current Subscription Header */}
      <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-text-primary">Current Subscription</h2>
          <p className="text-sm text-text-secondary mt-1">
            You are currently on the <span className="font-semibold text-text-primary">{currentPlan.name}</span> plan ({subscription.cycle}).
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-text-secondary uppercase tracking-wider font-semibold">Status</p>
            {subscription.status === 'active' && !subscription.cancelAtPeriodEnd ? (
              <span className="text-sm font-bold text-success">Active</span>
            ) : subscription.cancelAtPeriodEnd ? (
              <span className="text-sm font-bold text-warning">Cancels at period end</span>
            ) : (
              <span className="text-sm font-bold text-danger">Canceled</span>
            )}
          </div>
          <div className="w-px h-8 bg-border/50 hidden md:block" />
          <div className="text-right">
            <p className="text-xs text-text-secondary uppercase tracking-wider font-semibold">Renewal Date</p>
            <span className="text-sm font-bold text-text-primary">
              {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Plan Selection */}
      <div>
        <div className="mb-6">
          <h3 className="text-lg font-bold text-text-primary">Change Plan</h3>
          <p className="text-sm text-text-secondary">Select the plan that best fits your needs.</p>
        </div>
        
        <PlanComparison 
          plans={mockPlans} 
          currentPlanId={subscription.planId} 
          billingCycle={billingCycle}
          onCycleChange={setBillingCycle}
          onSelectPlan={handleSelectPlan}
        />
      </div>

      {/* Cancellation Section */}
      <div className="border-t border-border/50 pt-8 mt-8 flex justify-between items-center">
        <div>
          <h4 className="text-sm font-bold text-text-primary">Cancel Subscription</h4>
          <p className="text-xs text-text-secondary mt-1">
            If you cancel, you will lose access to premium features at the end of your billing cycle.
          </p>
        </div>
        <button 
          onClick={() => setIsCancelModalOpen(true)}
          disabled={subscription.cancelAtPeriodEnd || subscription.status === 'canceled'}
          className="flex items-center gap-2 px-4 py-2 bg-surface border border-border text-danger text-sm font-medium rounded-lg hover:bg-danger/10 transition-colors disabled:opacity-50"
        >
          <XCircle className="w-4 h-4" />
          Cancel Plan
        </button>
      </div>

      {selectedPlan && (
        <UpgradeModal 
          isOpen={isUpgradeModalOpen}
          onClose={() => setIsUpgradeModalOpen(false)}
          currentPlan={currentPlan}
          newPlan={selectedPlan}
          billingCycle={billingCycle}
          onConfirm={handleConfirmPlanChange}
        />
      )}

      <CancelSubscriptionModal 
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}
