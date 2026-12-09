
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Zap } from 'lucide-react';
import type { PricingPlan } from '../../../mock/billing/types';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: PricingPlan;
  newPlan: PricingPlan;
  billingCycle: 'monthly' | 'annual';
  onConfirm: () => void;
}

export function UpgradeModal({ isOpen, onClose, currentPlan, newPlan, billingCycle, onConfirm }: UpgradeModalProps) {
  if (!isOpen) return null;

  const currentPrice = billingCycle === 'monthly' ? currentPlan.monthlyPrice : currentPlan.annualPrice;
  const newPrice = billingCycle === 'monthly' ? newPlan.monthlyPrice : newPlan.annualPrice;
  const difference = newPrice - currentPrice;
  const isUpgrade = difference > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-surface border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-border/50 bg-primary/5">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-text-primary">Confirm {isUpgrade ? 'Upgrade' : 'Downgrade'}</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 text-center p-4 bg-bg border border-border/50 rounded-xl">
                <p className="text-xs font-semibold text-text-secondary mb-1">Current Plan</p>
                <p className="text-lg font-bold text-text-primary">{currentPlan.name}</p>
                <p className="text-sm text-text-secondary">${currentPrice}/{billingCycle === 'monthly' ? 'mo' : 'yr'}</p>
              </div>
              <div className="px-4 text-border">
                <ArrowRight className="w-6 h-6" />
              </div>
              <div className="flex-1 text-center p-4 bg-primary/10 border border-primary/20 rounded-xl">
                <p className="text-xs font-semibold text-primary mb-1">New Plan</p>
                <p className="text-lg font-bold text-primary">{newPlan.name}</p>
                <p className="text-sm text-primary">${newPrice}/{billingCycle === 'monthly' ? 'mo' : 'yr'}</p>
              </div>
            </div>

            <div className="bg-bg border border-border/50 rounded-lg p-4 space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Prorated difference</span>
                <span className="font-medium text-text-primary">${Math.abs(difference)}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-border/50 pt-2">
                <span className="font-semibold text-text-primary">Due today</span>
                <span className="font-bold text-primary">${isUpgrade ? difference : 0}</span>
              </div>
            </div>

            <p className="text-xs text-text-secondary text-center mb-6">
              Your new billing cycle will start today. By confirming, you agree to our terms of service.
            </p>

            <div className="flex justify-end gap-3">
              <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-primary bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors">
                Cancel
              </button>
              <button onClick={onConfirm} className="px-4 py-2 text-sm font-medium text-bg bg-primary rounded-lg hover:bg-primary-hover transition-colors">
                Confirm {isUpgrade ? 'Upgrade' : 'Downgrade'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
