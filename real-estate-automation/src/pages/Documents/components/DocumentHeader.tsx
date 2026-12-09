import { useState } from 'react';
import { Search, Plus, UploadCloud, LayoutGrid, List, Filter, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useDocuments } from '../hooks/useDocuments';
import { UploadModal } from './UploadModal';

export function DocumentHeader({ hook }: { hook: ReturnType<typeof useDocuments> }) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Documents & Contracts</h1>
          <p className="text-sm text-text-secondary mt-0.5">Securely manage all property, client and business documents.</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search documents..." 
              value={hook.search}
              onChange={(e) => hook.setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary placeholder:text-text-secondary/50 font-medium"
            />
          </div>

          <div className="flex items-center bg-surface border border-border/50 rounded-xl p-1 shadow-sm ml-1">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => hook.setView('grid')}
              className={`w-8 h-8 rounded-lg ${hook.view === 'grid' ? 'bg-brand-purple/10 text-brand-purple' : 'text-text-secondary hover:text-text-primary'}`}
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
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary w-10 h-10 hidden sm:flex">
            <Filter className="w-4 h-4" />
          </Button>

          <div className="border-l border-border/50 pl-2 ml-1 flex items-center gap-2">
            <Button variant="outline" className="gap-2 rounded-xl text-sm font-bold h-10 hidden md:flex border-border/50 shadow-sm">
              <Plus className="w-4 h-4" /> New Folder
            </Button>
            
            <Button onClick={() => setIsUploadOpen(true)} className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold">
              <UploadCloud className="w-4 h-4" /> Upload Document
            </Button>
          </div>
        </div>
      </div>
      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </>
  );
}
