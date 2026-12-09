import { useDeals } from '../hooks/useDeals';
import { User, Building2 } from 'lucide-react';
import dayjs from 'dayjs';

export function DealsTable({ hook }: { hook: ReturnType<typeof useDeals> }) {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] shadow-soft overflow-hidden flex flex-col h-[calc(100vh-280px)] min-h-[500px]">
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="sticky top-0 bg-surface z-10">
            <tr className="border-b border-border/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Deal Name</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Stage</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Value</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Probability</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Property</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Closing Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.deals.map(deal => (
              <tr 
                key={deal.id} 
                onClick={() => hook.setSelectedDealId(deal.id)}
                className="hover:bg-surface-hover transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-text-primary group-hover:text-brand-purple transition-colors">{deal.name}</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-0.5">{deal.id}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border bg-surface border-border/50 text-text-primary">
                    {deal.stage}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-brand-purple">
                    {formatCurrency(deal.expectedRevenue)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-bg rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${deal.probability}%` }} />
                    </div>
                    <span className="text-xs font-bold text-text-secondary">{deal.probability}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-secondary flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> {deal.clientName}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-secondary flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> {deal.propertyName}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-text-primary">
                    {dayjs(deal.closingDate).format('MMM D, YYYY')}
                  </span>
                </td>
              </tr>
            ))}
            
            {hook.deals.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-text-secondary">
                  No deals found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
