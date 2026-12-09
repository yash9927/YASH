import { Plus, Download, Upload, Copy, RefreshCw, Search } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useRoles } from '../hooks/useRoles';

export function RoleHeader({ hook }: { hook: ReturnType<typeof useRoles> }) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Role & Permission Management</h1>
        <p className="text-sm text-text-secondary mt-0.5">Manage roles, permission groups and secure access across the CRM.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search roles..." 
            value={hook.searchQuery}
            onChange={(e) => hook.setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary placeholder:text-text-secondary/50 font-medium"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden lg:flex text-text-secondary hover:text-text-primary rounded-xl">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <div className="w-px h-6 bg-border/50 mx-1 hidden lg:block" />
          <Button variant="ghost" size="icon" className="hidden lg:flex text-text-secondary hover:text-text-primary rounded-xl">
            <Upload className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden lg:flex text-text-secondary hover:text-text-primary rounded-xl">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="hidden lg:flex gap-2 rounded-xl h-10 border-border/50 shadow-sm ml-1">
            <Copy className="w-4 h-4" /> Clone Role
          </Button>
          <Button 
            onClick={() => hook.setIsCreateModalOpen(true)}
            className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold ml-1"
          >
            <Plus className="w-4 h-4" /> Create Role
          </Button>
        </div>
      </div>
    </div>
  );
}
