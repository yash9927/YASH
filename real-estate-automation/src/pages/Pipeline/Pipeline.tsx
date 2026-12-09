import { Search, SlidersHorizontal, Plus, Download, Upload } from 'lucide-react';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { Button } from '../../components/ui/button';
import { usePipeline } from './hooks/usePipeline';
import { PipelineBoard } from './components/PipelineBoard';
import { PipelineSidebar } from './components/PipelineSidebar';

export function Pipeline() {
  const pipelineHook = usePipeline();
  
  return (
    <div className="flex flex-col h-full relative">
      {/* Page Header */}
      <div className="sticky top-0 z-20 bg-bg/80 backdrop-blur-xl border-b border-border/50">
        <ContentContainer className="py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Pipeline</h1>
              <p className="text-sm text-text-secondary mt-1">Manage deals and track sales progress.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 md:gap-3 w-full md:w-auto">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input 
                  type="text" 
                  placeholder="Search deals..." 
                  value={pipelineHook.searchQuery}
                  onChange={(e) => pipelineHook.setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 transition-all w-full text-text-primary placeholder:text-text-secondary"
                />
              </div>
              <Button variant="outline" className="gap-2 rounded-xl border-border/50 shadow-sm hidden md:flex">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </Button>
              <div className="h-6 w-px bg-border/50 hidden md:block mx-1" />
              <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm hidden sm:flex">
                <Upload className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm hidden sm:flex">
                <Download className="w-4 h-4" />
              </Button>
              <Button className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 shrink-0">
                <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Create Deal</span>
              </Button>
            </div>
          </div>
        </ContentContainer>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex">
        {/* Kanban Board Container (Scrollable Horizontal & Vertical) */}
        <div className="flex-1 overflow-auto bg-bg/50">
          <PipelineBoard hook={pipelineHook} />
        </div>
        
        {/* Right Sidebar (Fixed) */}
        <div className="w-80 border-l border-border/50 bg-bg/50 backdrop-blur-sm p-6 overflow-y-auto hidden xl:block shrink-0">
          <PipelineSidebar totalLeads={pipelineHook.totalLeads} columns={pipelineHook.columns} />
        </div>
      </div>
    </div>
  );
}
