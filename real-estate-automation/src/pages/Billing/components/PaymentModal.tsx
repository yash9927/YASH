import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import type { Invoice } from '../../../mock/billing/types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice | null;
  onSuccess: (invoiceId: string) => void;
}

export function PaymentModal({ isOpen, onClose, invoice, onSuccess }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !invoice) return null;

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate network delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess(invoice.id);
        setIsSuccess(false); // reset for next time
      }, 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={!isProcessing && !isSuccess ? onClose : undefined}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-sm bg-surface border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
        >
          {isSuccess ? (
            <div className="p-8 flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4"
              >
                <CheckCircle className="w-8 h-8 text-success" />
              </motion.div>
              <h2 className="text-xl font-bold text-text-primary mb-2">Payment Successful</h2>
              <p className="text-sm text-text-secondary">
                Invoice {invoice.number} has been paid.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between p-5 border-b border-border/50">
                <h2 className="text-lg font-bold text-text-primary">Pay Invoice</h2>
                <button 
                  onClick={onClose} 
                  disabled={isProcessing}
                  className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary disabled:opacity-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-sm text-text-secondary mb-1">Amount Due</p>
                  <p className="text-3xl font-bold text-text-primary">${invoice.total.toFixed(2)}</p>
                </div>

                <div className="bg-bg border border-border/50 rounded-lg p-3 mb-6">
                  <label className="block text-xs font-semibold text-text-secondary mb-2">Payment Method</label>
                  <select className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary outline-none focus:border-primary">
                    <option>Visa ending in 4242 (Default)</option>
                    <option>Mastercard ending in 8210</option>
                  </select>
                </div>

                <button 
                  onClick={handlePay}
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-bg text-sm font-bold rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-80"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Pay $${invoice.total.toFixed(2)}`
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
