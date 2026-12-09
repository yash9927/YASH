import { Search, Plus, Filter, LayoutGrid, List, RefreshCw, Download, Upload } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useDeals } from '../hooks/useDeals';

export function DealHeader({ hook }: { hook: ReturnType<typeof useDeals> }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Deals & Opportunities</h1>
        <p className="text-sm text-text-secondary mt-0.5">Track every opportunity from first contact to successful closing.</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search deals, clients..." 
            value={hook.search}
            onChange={(e) => hook.setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 text-text-primary placeholder:text-text-secondary/50 font-medium"
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-surface border border-border/50 rounded-xl p-1 shadow-sm">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => hook.setView('kanban')}
            className={`w-8 h-8 rounded-lg ${hook.view === 'kanban' ? 'bg-brand-purple/10 text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => hook.setView('table')}
            className={`w-8 h-8 rounded-lg ${hook.view === 'table' ? 'bg-brand-purple/10 text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>

        <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary w-10 h-10 hidden sm:flex">
          <RefreshCw className="w-4 h-4" />
        </Button>
        
        <div className="hidden lg:flex items-center gap-2 border-l border-border/50 pl-3 ml-1">
          <Button variant="ghost" size="sm" className="text-text-secondary hover:text-text-primary font-medium gap-1.5 h-10 px-3 rounded-xl">
            <Upload className="w-4 h-4" /> Import
          </Button>
          <Button variant="ghost" size="sm" className="text-text-secondary hover:text-text-primary font-medium gap-1.5 h-10 px-3 rounded-xl">
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>

        <Button variant="outline" className="rounded-xl border-border/50 shadow-sm gap-2 text-sm font-bold h-10 hidden md:flex text-text-secondary ml-1">
          <Filter className="w-4 h-4" /> Filters
        </Button>
        
        <Button className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold ml-1">
          <Plus className="w-4 h-4" /> New Deal
        </Button>
      </div>
    </div>
  );
}
