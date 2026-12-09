import { toast } from 'sonner';
import { useState } from 'react';
import { CreditCard, Calendar, Users, HardDrive } from 'lucide-react';
import { BillingKpiCard } from './components/BillingKpiCard';
import { CurrentPlanCard } from './components/CurrentPlanCard';
import { UsageCard } from './components/UsageCard';
import { PaymentMethodCard } from './components/PaymentMethodCard';
import { PaymentMethodModal } from './components/PaymentMethodModal';
import { mockPlans } from '../../mock/billing/plans';
import { mockSubscription } from '../../mock/billing/subscription';
import { mockPaymentMethods } from '../../mock/billing/paymentMethods';
import type { UsageMetric, PaymentMethod } from '../../mock/billing/types';

const mockUsage: UsageMetric[] = [
  { id: 'u1', label: 'Active Users', used: 8, limit: 10 },
  { id: 'u2', label: 'Storage', used: 42, limit: 50, unit: 'GB' },
  { id: 'u3', label: 'API Requests', used: 8500, limit: 10000 },
];

export function BillingOverview() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);

  const currentPlan = mockPlans.find(p => p.id === mockSubscription.planId)!;

  const handleSetDefault = (id: string) => {
    setPaymentMethods(prev => prev.map(pm => ({
      ...pm,
      isDefault: pm.id === id
    })));
  };

  const handleRemove = (id: string) => {
    setPaymentMethods(prev => prev.filter(pm => pm.id !== id));
  };

  const handleAddCard = (data: any) => {
    const newMethod: PaymentMethod = {
      id: `pm_${Date.now()}`,
      type: 'card',
      last4: data.cardNumber.slice(-4),
      brand: 'Visa',
      expMonth: parseInt(data.expiry.split('/')[0]),
      expYear: parseInt(`20${data.expiry.split('/')[1]}`),
      isDefault: paymentMethods.length === 0
    };
    setPaymentMethods(prev => [...prev, newMethod]);
    // Simulate toast
    toast('');
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <BillingKpiCard 
          label="Current Plan" 
          value={currentPlan.name} 
          icon={CreditCard} 
          color="text-primary" 
          bg="bg-primary/10" 
        />
        <BillingKpiCard 
          label="Monthly Cost" 
          value={`$${mockSubscription.cycle === 'monthly' ? currentPlan.monthlyPrice : currentPlan.annualPrice}`} 
          icon={Calendar} 
          color="text-success" 
          bg="bg-success/10" 
        />
        <BillingKpiCard 
          label="Users" 
          value={`${mockUsage[0].used} / ${mockUsage[0].limit}`} 
          icon={Users} 
          color="text-warning" 
          bg="bg-warning/10" 
        />
        <BillingKpiCard 
          label="Storage" 
          value={`${mockUsage[1].used}GB`} 
          icon={HardDrive} 
          color="text-danger" 
          bg="bg-danger/10" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Plan & Payment Methods */}
        <div className="lg:col-span-2 space-y-6">
          <CurrentPlanCard plan={currentPlan} subscription={mockSubscription} />
          
          <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Payment Methods</h3>
                <p className="text-xs text-text-secondary mt-1">Manage cards and bank accounts used for billing.</p>
              </div>
              <button 
                onClick={() => setIsAddCardOpen(true)}
                className="px-3 py-1.5 bg-bg border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors"
              >
                Add Method
              </button>
            </div>
            
            <div className="space-y-3">
              {paymentMethods.map(pm => (
                <PaymentMethodCard 
                  key={pm.id} 
                  method={pm} 
                  onSetDefault={handleSetDefault} 
                  onRemove={handleRemove} 
                />
              ))}
              {paymentMethods.length === 0 && (
                <p className="text-sm text-text-secondary text-center py-4">No payment methods found.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Usage & Billing Info */}
        <div className="space-y-6">
          <UsageCard metrics={mockUsage} />
          
          {/* Billing Info Form (Simplified Mock) */}
          <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-text-primary mb-4">Billing Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Company Name</label>
                <input type="text" defaultValue="Acme Corp" className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm text-text-primary focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Billing Email</label>
                <input type="email" defaultValue="billing@acme.com" className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm text-text-primary focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Tax ID / VAT</label>
                <input type="text" defaultValue="US-123456789" className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm text-text-primary focus:border-primary outline-none" />
              </div>
              <button className="w-full px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      <PaymentMethodModal 
        isOpen={isAddCardOpen} 
        onClose={() => setIsAddCardOpen(false)}
        onSuccess={handleAddCard}
      />
    </div>
  );
}
