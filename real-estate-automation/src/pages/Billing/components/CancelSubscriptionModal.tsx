import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle } from 'lucide-react';
import { cn } from '../../../lib/utils/utils';

interface CancelSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

const reasons = [
  'Too expensive',
  'Not using enough',
  'Missing feature',
  'Moving to another platform',
  'Technical issue',
  'Other'
];

export function CancelSubscriptionModal({ isOpen, onClose, onConfirm }: CancelSubscriptionModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (selectedReason) {
      onConfirm(selectedReason);
    }
  };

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
          className="relative w-full max-w-md bg-surface border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-border/50 bg-danger/5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-danger" />
              <h2 className="text-lg font-bold text-text-primary">Cancel Subscription</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            <p className="text-sm text-text-primary mb-6">
              We're sorry to see you go. Please let us know why you are canceling so we can improve.
            </p>

            <div className="space-y-2 mb-6">
              {reasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setSelectedReason(reason)}
                  className={cn(
                    "w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors",
                    selectedReason === reason 
                      ? "bg-primary/5 border-primary text-primary font-medium" 
                      : "bg-bg border-border text-text-secondary hover:border-border/80"
                  )}
                >
                  {reason}
                </button>
              ))}
            </div>

            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mb-6">
              <p className="text-xs text-warning">
                Your subscription will remain active until the end of the current billing period. 
                After that, your account will be downgraded to a free state.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleConfirm} 
                disabled={!selectedReason}
                className="w-full px-4 py-2 text-sm font-medium text-bg bg-danger rounded-lg hover:bg-danger/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel Subscription
              </button>
              <button 
                onClick={onClose} 
                className="w-full px-4 py-2 text-sm font-medium text-text-primary bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors"
              >
                Keep Subscription
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
