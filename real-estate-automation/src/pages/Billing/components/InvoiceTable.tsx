import { toast } from 'sonner';
import React from 'react';
import type { Invoice } from '../../../mock/billing/types';
import { cn } from '../../../lib/utils/utils';
import { Download, Eye, DollarSign } from 'lucide-react';

interface InvoiceTableProps {
  invoices: Invoice[];
  onView: (invoice: Invoice) => void;
  onPay: (invoice: Invoice) => void;
}

export function InvoiceTable({ invoices, onView, onPay }: InvoiceTableProps) {
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'overdue': 
      case 'failed': return 'bg-danger/10 text-danger border-danger/20';
      case 'refunded': return 'bg-border/50 text-text-secondary border-border';
      default: return 'bg-surface text-text-primary border-border';
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast('');
  };

  return (
    <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-hover border-b border-border/50">
              <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Invoice</th>
              <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-text-secondary text-sm">
                  No invoices found.
                </td>
              </tr>
            ) : (
              invoices.map((invoice) => (
                <tr 
                  key={invoice.id} 
                  className="hover:bg-surface-hover/50 transition-colors cursor-pointer group"
                  onClick={() => onView(invoice)}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-text-primary">{invoice.number}</p>
                    <p className="text-xs text-text-secondary">{invoice.planName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-text-primary">{new Date(invoice.date).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-text-primary">${invoice.total.toFixed(2)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide border",
                      getStatusColor(invoice.status)
                    )}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {(invoice.status === 'failed' || invoice.status === 'overdue') && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); onPay(invoice); }}
                          className="p-1.5 bg-primary/10 text-primary hover:bg-primary/20 rounded-md transition-colors"
                          title="Pay Now"
                        >
                          <DollarSign className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        onClick={handleDownload}
                        className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-md transition-colors"
                        title="Download PDF"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-md transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
