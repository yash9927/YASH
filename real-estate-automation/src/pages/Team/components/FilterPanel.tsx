import { Filter, ChevronDown, Download } from 'lucide-react';

export function FilterPanel() {
  const filters = ['Department', 'Role', 'Status', 'Manager', 'Performance'];

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-2 custom-scrollbar">
      <div className="flex items-center gap-2 bg-surface border border-border/50 rounded-xl px-3 py-2 text-sm font-bold text-text-primary shrink-0">
        <Filter className="w-4 h-4 text-brand-purple" /> Filters
      </div>

      <button className="flex items-center gap-2 bg-brand-purple text-white rounded-xl px-4 py-2 text-sm font-bold shadow-sm shrink-0">
        All Members <ChevronDown className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-border/50 mx-1 shrink-0" />

      {filters.map(filter => (
        <button key={filter} className="flex items-center gap-2 bg-surface border border-border/50 hover:bg-surface-hover hover:border-brand-purple/30 transition-colors rounded-xl px-4 py-2 text-sm font-medium text-text-secondary shrink-0">
          {filter} <ChevronDown className="w-3.5 h-3.5" />
        </button>
      ))}

      <div className="flex-1" />

      <button className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm font-bold shrink-0 px-2">
        <Download className="w-4 h-4" /> Export CSV
      </button>
    </div>
  );
}
