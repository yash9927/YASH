import { Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { leadStatuses, pipelineStages, leadPriorities } from "../../mock/leads/leads";

interface AdvancedFiltersProps {
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  priorityFilter: string;
  setPriorityFilter: (value: string) => void;
  stageFilter: string;
  setStageFilter: (value: string) => void;
}

export function AdvancedFilters({ 
  globalFilter, setGlobalFilter,
  statusFilter, setStatusFilter,
  priorityFilter, setPriorityFilter,
  stageFilter, setStageFilter
}: AdvancedFiltersProps) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-surface p-4 rounded-2xl border border-border/50 shadow-sm">
      <div className="flex-1 w-full max-w-2xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-brand-purple transition-colors" />
          <Input 
            type="text" 
            placeholder="Search by Name, Email, Phone, Company, or Job Title..." 
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="w-full pl-10 bg-bg border-border/50 focus:border-brand-purple/50 focus:bg-surface transition-all h-11 rounded-xl"
          />
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 xl:pb-0 hide-scrollbar w-full xl:w-auto">
        <select 
          className="h-11 px-4 rounded-xl bg-bg border border-border/50 text-text-secondary focus:outline-none focus:border-brand-purple/50 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==')] bg-no-repeat bg-[position:right_12px_center] bg-[length:16px] pr-10"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {leadStatuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        
        <select 
          className="h-11 px-4 rounded-xl bg-bg border border-border/50 text-text-secondary focus:outline-none focus:border-brand-purple/50 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==')] bg-no-repeat bg-[position:right_12px_center] bg-[length:16px] pr-10"
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
        >
          <option value="">All Stages</option>
          {pipelineStages.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        
        <select 
          className="h-11 px-4 rounded-xl bg-bg border border-border/50 text-text-secondary focus:outline-none focus:border-brand-purple/50 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==')] bg-no-repeat bg-[position:right_12px_center] bg-[length:16px] pr-10"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">All Priorities</option>
          {leadPriorities.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        
        {(statusFilter || stageFilter || priorityFilter || globalFilter) && (
          <Button 
            variant="ghost" 
            className="h-11 rounded-xl text-danger hover:bg-danger/10 hover:text-danger px-3 gap-2"
            onClick={() => {
              setStatusFilter('');
              setStageFilter('');
              setPriorityFilter('');
              setGlobalFilter('');
            }}
          >
            <X className="w-4 h-4" /> Reset
          </Button>
        )}
        
        <div className="h-8 w-px bg-border/50 mx-1 hidden sm:block" />
        
        <Button variant="default" className="h-11 rounded-xl shadow-md group whitespace-nowrap">
          <SlidersHorizontal className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          More Filters
        </Button>
      </div>
    </div>
  );
}
