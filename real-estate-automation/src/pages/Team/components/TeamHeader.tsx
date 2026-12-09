import { Plus, UserPlus, RefreshCw, Search, LayoutGrid, List, Network } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useTeam } from '../hooks/useTeam';

export function TeamHeader({ hook }: { hook: ReturnType<typeof useTeam> }) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Team Management</h1>
        <p className="text-sm text-text-secondary mt-0.5">Manage employees, agents, departments and permissions.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search employees..." 
            value={hook.searchQuery}
            onChange={(e) => hook.setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary placeholder:text-text-secondary/50 font-medium"
          />
        </div>

        {/* View Switcher */}
        <div className="flex p-1 bg-surface border border-border/50 rounded-xl">
          <button onClick={() => hook.setViewMode('table')} className={`p-1.5 rounded-lg transition-colors ${hook.viewMode === 'table' ? 'bg-bg shadow-sm text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}>
            <List className="w-4 h-4" />
          </button>
          <button onClick={() => hook.setViewMode('grid')} className={`p-1.5 rounded-lg transition-colors ${hook.viewMode === 'grid' ? 'bg-bg shadow-sm text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}>
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button onClick={() => hook.setViewMode('org')} className={`p-1.5 rounded-lg transition-colors ${hook.viewMode === 'org' ? 'bg-bg shadow-sm text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}>
            <Network className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="border-l border-border/50 pl-3 ml-1 flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden lg:flex text-text-secondary hover:text-text-primary rounded-xl">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden lg:flex text-text-secondary hover:text-text-primary rounded-xl">
            <UserPlus className="w-4 h-4" />
          </Button>
          <Button 
            onClick={() => hook.setIsAddMemberOpen(true)}
            className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold ml-1"
          >
            <Plus className="w-4 h-4" /> Add Member
          </Button>
        </div>
      </div>
    </div>
  );
}
