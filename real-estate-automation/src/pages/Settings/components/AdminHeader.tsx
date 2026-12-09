import { Download, Upload, Search, RefreshCw, HardDrive } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useAdmin } from '../hooks/useAdmin';

export function AdminHeader({ hook }: { hook: ReturnType<typeof useAdmin> }) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Enterprise Admin Panel</h1>
        <p className="text-sm text-text-secondary mt-0.5">Manage the entire CRM platform from one centralized location.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Global Search..." 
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
          <Button variant="outline" className="hidden lg:flex gap-2 rounded-xl h-10 border-border/50 shadow-sm text-text-primary">
            <Upload className="w-4 h-4 text-text-secondary" /> Import Config
          </Button>
          <Button variant="outline" className="hidden lg:flex gap-2 rounded-xl h-10 border-border/50 shadow-sm text-text-primary">
            <Download className="w-4 h-4 text-text-secondary" /> Export Settings
          </Button>
          <Button className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold ml-1">
            <HardDrive className="w-4 h-4" /> System Backup
          </Button>
        </div>
      </div>
    </div>
  );
}
