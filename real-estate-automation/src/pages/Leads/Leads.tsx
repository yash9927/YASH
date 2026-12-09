import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Download, Upload, RotateCw, LayoutGrid, KanbanSquare, AlignJustify } from "lucide-react";
import { ContentContainer } from "../../components/layout/ContentContainer";
import { LeadsStatistics } from "../../components/leads/LeadsStatistics";
import { AdvancedFilters } from "../../components/leads/AdvancedFilters";
import { LeadsDataTable } from "../../components/leads/LeadsDataTable";
import { LeadDetailsDrawer } from "../../components/leads/LeadDetailsDrawer";
import { RightSidePanel } from "../../components/leads/RightSidePanel";
import { ViewSwitcher, type ViewType } from "../../components/leads/ViewSwitcher";
import { Button } from "../../components/ui/button";
import { type Lead } from "../../mock/leads/leads";
import { useAppStore } from "../../store/useAppStore";
import { toast } from "sonner";
import { AddLeadModal } from "../../components/leads/AddLeadModal";

export function Leads() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('Table');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');
  
  // Advanced filters state
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('');
  const [stageFilter, setStageFilter] = useState<string>('');

  const leads = useAppStore(state => state.leads);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Lead data refreshed.");
    }, 800);
  };

  return (
    <ContentContainer>
      <LeadDetailsDrawer 
        lead={selectedLead} 
        isOpen={!!selectedLead} 
        onClose={() => setSelectedLead(null)} 
      />
      <AddLeadModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full flex gap-6 pb-12"
      >
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          
          {/* Top Header */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl md:text-3xl font-display font-bold text-text-primary tracking-tight">
                  Lead Management
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold">
                  {leads.length} Leads
                </span>
              </div>
              <p className="text-sm text-text-secondary">
                Track, assign, and convert your leads into successful deals.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <ViewSwitcher currentView={currentView} onChange={setCurrentView} />
              <div className="h-8 w-px bg-border/50 mx-1 hidden sm:block" />
              
              <Button variant="outline" size="sm" className="rounded-xl shadow-sm gap-2" onClick={() => toast.info("Import feature coming soon")}>
                <Upload className="w-4 h-4" /> Import
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl shadow-sm gap-2" onClick={() => toast.info("Export feature coming soon")}>
                <Download className="w-4 h-4" /> Export
              </Button>
              
              <button 
                onClick={handleRefresh}
                className="p-2 text-text-secondary hover:text-text-primary bg-surface border border-border/50 rounded-xl shadow-sm hover:bg-surface-hover transition-colors"
              >
                <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-brand-purple' : ''}`} />
              </button>

              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="rounded-xl shadow-md shadow-brand-purple/20 gap-2"
              >
                <Plus className="w-4 h-4" /> Add Lead
              </Button>
            </div>
          </div>

          <LeadsStatistics />
          
          {/* Advanced Filters */}
          <AdvancedFilters 
            globalFilter={globalFilter} 
            setGlobalFilter={setGlobalFilter} 
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            stageFilter={stageFilter}
            setStageFilter={setStageFilter}
          />
          
          {/* View Area */}
          <div className="flex-1 bg-surface border border-border/50 rounded-2xl shadow-soft overflow-hidden min-h-[500px] relative">
            <AnimatePresence mode="wait">
              {currentView === 'Table' && (
                <motion.div 
                  key="table"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <LeadsDataTable 
                    onRowClick={setSelectedLead} 
                    globalFilter={globalFilter} 
                    statusFilter={statusFilter}
                    priorityFilter={priorityFilter}
                    stageFilter={stageFilter}
                  />
                </motion.div>
              )}
              {currentView !== 'Table' && (
                <motion.div 
                  key="other"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full flex items-center justify-center p-12 text-center"
                >
                  <div>
                    <div className="w-16 h-16 mx-auto bg-surface-hover rounded-2xl border border-border/50 flex items-center justify-center mb-4 text-text-secondary">
                      {currentView === 'Grid' && <LayoutGrid className="w-8 h-8" />}
                      {currentView === 'Kanban' && <KanbanSquare className="w-8 h-8" />}
                      {currentView === 'List' && <AlignJustify className="w-8 h-8" />}
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{currentView} View</h3>
                    <p className="text-sm text-text-secondary max-w-sm mx-auto">
                      This view is under construction. The data table is fully functional.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="hidden 2xl:block w-[320px] shrink-0">
          <RightSidePanel />
        </div>
      </motion.div>
    </ContentContainer>
  );
}
