import { ChevronDown, Filter } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';

export function FilterPanel({ hook }: { hook: ReturnType<typeof useAnalytics> }) {
  const filters = ['Agent', 'Lead Source', 'Property Type', 'Location', 'Status'];

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-2 custom-scrollbar">
      <div className="flex items-center gap-2 bg-surface border border-border/50 rounded-xl px-3 py-2 text-sm font-bold text-text-primary shrink-0">
        <Filter className="w-4 h-4 text-brand-purple" /> Filters
      </div>

      <button className="flex items-center gap-2 bg-brand-purple text-white rounded-xl px-4 py-2 text-sm font-bold shadow-sm shrink-0">
        {hook.dateRange} <ChevronDown className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-border/50 mx-1 shrink-0" />

      {filters.map(filter => (
        <button key={filter} className="flex items-center gap-2 bg-surface border border-border/50 hover:bg-surface-hover hover:border-brand-purple/30 transition-colors rounded-xl px-4 py-2 text-sm font-medium text-text-secondary shrink-0">
          {filter} <ChevronDown className="w-3.5 h-3.5" />
        </button>
      ))}
    </div>
  );
}
