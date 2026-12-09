
import { Search, Filter } from 'lucide-react';
import type { InvoiceStatus } from '../../../mock/billing/types';

interface InvoiceFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: InvoiceStatus | 'all';
  onStatusChange: (status: InvoiceStatus | 'all') => void;
}

export function InvoiceFilters({ searchQuery, onSearchChange, statusFilter, onStatusChange }: InvoiceFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input 
          type="text" 
          placeholder="Search invoice number, plan..." 
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
        />
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg">
          <Filter className="w-4 h-4 text-text-secondary" />
          <select 
            value={statusFilter}
            onChange={e => onStatusChange(e.target.value as any)}
            className="bg-transparent border-none text-sm text-text-primary focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>
      </div>
    </div>
  );
}
