import { useState, useMemo } from 'react';
import { mockInvoices } from '../../mock/billing/invoices';
import type { Invoice, InvoiceStatus } from '../../mock/billing/types';
import { InvoiceFilters } from './components/InvoiceFilters';
import { InvoiceTable } from './components/InvoiceTable';
import { InvoiceDetailsDrawer } from './components/InvoiceDetailsDrawer';
import { PaymentModal } from './components/PaymentModal';

export function InvoicePage() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [_isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [invoiceToPay, setInvoiceToPay] = useState<Invoice | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch = inv.number.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            inv.planName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchQuery, statusFilter]);

  const handleView = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDrawerOpen(true);
  };

  const handlePayInitiate = (invoice: Invoice) => {
    setInvoiceToPay(invoice);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (invoiceId: string) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoiceId ? { ...inv, status: 'paid' } : inv
    ));
    setIsPaymentModalOpen(false);
    
    // If the drawer is open for this invoice, update the local selected state so it reflects immediately
    if (selectedInvoice && selectedInvoice.id === invoiceId) {
      setSelectedInvoice(prev => prev ? { ...prev, status: 'paid' } : null);
    }
  };

  return (
    <div className="pb-10">
      
      <div className="mb-6">
        <h2 className="text-lg font-bold text-text-primary mb-1">Invoice History</h2>
        <p className="text-sm text-text-secondary">View, search, and manage your billing invoices.</p>
      </div>

      <InvoiceFilters 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      <InvoiceTable 
        invoices={filteredInvoices} 
        onView={handleView}
        onPay={handlePayInitiate}
      />

      <InvoiceDetailsDrawer 
        invoice={selectedInvoice}
        onClose={() => setIsDrawerOpen(false)}
      />

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        invoice={invoiceToPay}
        onSuccess={handlePaymentSuccess}
      />

    </div>
  );
}
