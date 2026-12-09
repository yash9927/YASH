
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink } from 'lucide-react';
import type { Invoice } from '../../../mock/billing/types';
import { cn } from '../../../lib/utils/utils';

interface InvoiceDetailsDrawerProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export function InvoiceDetailsDrawer({ invoice, onClose }: InvoiceDetailsDrawerProps) {
  if (!invoice) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-xl h-full bg-surface border-l border-border/50 shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-border/50 bg-bg">
            <div>
              <h2 className="text-lg font-bold text-text-primary">Invoice {invoice.number}</h2>
              <p className="text-sm text-text-secondary mt-1">
                {new Date(invoice.date).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary" title="Download">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary" title="Print">
                <Printer className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary ml-2">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            
            {/* Status & Amount */}
            <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div>
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Amount Due</p>
                <p className="text-3xl font-bold text-text-primary">${invoice.total.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Status</p>
                <span className={cn(
                  "inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                  invoice.status === 'paid' ? "bg-success/10 text-success" :
                  invoice.status === 'pending' ? "bg-warning/10 text-warning" :
                  "bg-danger/10 text-danger"
                )}>
                  {invoice.status}
                </span>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-semibold text-text-primary mb-2">Billed To</h3>
                <p className="text-text-secondary">Acme Corp</p>
                <p className="text-text-secondary">123 Main St</p>
                <p className="text-text-secondary">San Francisco, CA 94105</p>
                <p className="text-text-secondary">billing@acme.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary mb-2">Payment Details</h3>
                <p className="text-text-secondary mb-1">
                  <span className="font-medium text-text-primary">Due Date:</span> {new Date(invoice.dueDate).toLocaleDateString()}
                </p>
                <p className="text-text-secondary mb-1">
                  <span className="font-medium text-text-primary">Period:</span> {new Date(invoice.periodStart).toLocaleDateString()} - {new Date(invoice.periodEnd).toLocaleDateString()}
                </p>
                {invoice.paymentMethodId && (
                  <p className="text-text-secondary flex items-center gap-1 mt-2">
                    <ExternalLink className="w-3 h-3" /> Paid via Card ending 4242
                  </p>
                )}
              </div>
            </div>

            {/* Line Items */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary border-b border-border/50 pb-2 mb-4">Invoice Items</h3>
              <div className="overflow-x-auto w-full -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar"><table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-text-secondary border-b border-border/50">
                    <th className="pb-2 font-medium">Description</th>
                    <th className="pb-2 font-medium text-right">Qty</th>
                    <th className="pb-2 font-medium text-right">Unit Price</th>
                    <th className="pb-2 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {invoice.items.map(item => (
                    <tr key={item.id}>
                      <td className="py-3 text-text-primary">{item.description}</td>
                      <td className="py-3 text-text-secondary text-right">{item.quantity}</td>
                      <td className="py-3 text-text-secondary text-right">${item.unitPrice.toFixed(2)}</td>
                      <td className="py-3 text-text-primary text-right font-medium">${item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="pt-4 text-right text-text-secondary">Subtotal</td>
                    <td className="pt-4 text-right text-text-primary">${invoice.amount.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="pt-2 text-right text-text-secondary">Tax (0%)</td>
                    <td className="pt-2 text-right text-text-primary">${invoice.tax.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="pt-4 text-right font-bold text-text-primary">Total</td>
                    <td className="pt-4 text-right font-bold text-text-primary text-lg">${invoice.total.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table></div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
