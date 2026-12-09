import { useState, useMemo } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  type SortingState,
  type VisibilityState,
  type ColumnOrderState,
} from "@tanstack/react-table";
import { type Lead, type LeadStatus, type LeadPriority } from "../../mock/leads/leads";
import { useAppStore } from "../../store/useAppStore";
import { MoreHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, Settings2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Button } from "../ui/button";
import { NoResultsState } from "./EmptyStates";

const columnHelper = createColumnHelper<Lead>();

const StatusBadge = ({ status }: { status: LeadStatus }) => {
  const styles: Record<LeadStatus, string> = {
    'New': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Contacted': 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
    'Qualified': 'bg-brand-purple/10 text-brand-purple border-brand-purple/20',
    'Meeting Scheduled': 'bg-brand-magenta/10 text-brand-magenta border-brand-magenta/20',
    'Proposal Sent': 'bg-pink-500/10 text-pink-600 border-pink-500/20',
    'Negotiation': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Won': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    'Lost': 'bg-danger/10 text-danger border-danger/20'
  };
  return <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${styles[status]}`}>{status}</span>;
};

const PriorityBadge = ({ priority }: { priority: LeadPriority }) => {
  const styles: Record<LeadPriority, string> = {
    'Urgent': 'text-danger bg-danger/10',
    'High': 'text-amber-600 bg-amber-500/10',
    'Medium': 'text-brand-purple bg-brand-purple/10',
    'Low': 'text-text-secondary bg-surface-hover'
  };
  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md ${styles[priority]}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${styles[priority].split(' ')[0].replace('text-', 'bg-')}`} />
      <span className="text-[11px] font-semibold uppercase tracking-wider">{priority}</span>
    </div>
  );
};

interface LeadsDataTableProps {
  onRowClick: (lead: Lead) => void;
  globalFilter: string;
  statusFilter?: string;
  priorityFilter?: string;
  stageFilter?: string;
}

export function LeadsDataTable({ 
  onRowClick, globalFilter,
  statusFilter, priorityFilter, stageFilter
}: LeadsDataTableProps) {
  const storeLeads = useAppStore(state => state.leads);
  
  const leads = storeLeads.filter(lead => {
    if (statusFilter && lead.status !== statusFilter) return false;
    if (priorityFilter && lead.priority !== priorityFilter) return false;
    if (stageFilter && lead.pipelineStage !== stageFilter) return false;
    return true;
  });
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    country: false,
    city: false,
    industry: false,
  });
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([]);

  const columns = useMemo(() => [
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center w-full h-full px-2">
          <input
            type="checkbox"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
            className="w-4 h-4 rounded border-border/50 text-brand-purple focus:ring-brand-purple/30 bg-bg cursor-pointer"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center w-full h-full px-2" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            className="w-4 h-4 rounded border-border/50 text-brand-purple focus:ring-brand-purple/30 bg-bg cursor-pointer"
          />
        </div>
      ),
      size: 50,
      enableSorting: false,
      enableHiding: false,
    }),
    columnHelper.accessor("fullName", {
      id: "fullName",
      header: "Lead",
      cell: info => {
        const lead = info.row.original;
        return (
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9 rounded-full border border-border/50 overflow-hidden bg-surface-hover flex items-center justify-center shrink-0">
              <AvatarImage src={lead.avatar} />
              <AvatarFallback className="text-xs font-medium text-text-secondary">
                {lead.fullName.split(' ').map(n=>n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-text-primary truncate">{info.getValue()}</p>
              <p className="text-xs text-text-secondary truncate">{lead.email}</p>
            </div>
          </div>
        );
      },
      size: 250,
    }),
    columnHelper.accessor("company", { 
      header: "Company", 
      cell: info => (
        <div>
          <p className="text-sm font-medium text-text-primary truncate">{info.getValue()}</p>
          <p className="text-[11px] text-text-secondary truncate">{info.row.original.jobTitle}</p>
        </div>
      ),
      size: 180 
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: info => <StatusBadge status={info.getValue()} />,
      size: 150,
    }),
    columnHelper.accessor("pipelineStage", {
      header: "Pipeline",
      cell: info => <span className="text-sm text-text-secondary font-medium">{info.getValue()}</span>,
      size: 130,
    }),
    columnHelper.accessor("priority", {
      header: "Priority",
      cell: info => <PriorityBadge priority={info.getValue()} />,
      size: 120,
    }),
    columnHelper.accessor("leadScore", {
      header: "Score",
      cell: info => {
        const val = info.getValue();
        return (
          <div className="flex items-center gap-2">
            <div className="w-full bg-surface-hover rounded-full h-1.5 overflow-hidden max-w-[50px]">
              <div 
                className={`h-full rounded-full ${val >= 80 ? 'bg-emerald-500' : val >= 50 ? 'bg-amber-500' : 'bg-danger'}`} 
                style={{ width: `${val}%` }} 
              />
            </div>
            <span className="text-xs font-semibold text-text-secondary">{val}</span>
          </div>
        );
      },
      size: 120,
    }),
    columnHelper.accessor("assignedTo", {
      header: "Assigned To",
      cell: info => {
        const agent = info.getValue();
        return (
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6 rounded-full overflow-hidden shrink-0 bg-surface-hover flex items-center justify-center">
               <AvatarImage src={agent.avatar} />
               <AvatarFallback className="text-[10px] text-brand-purple">{agent.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-text-secondary truncate">{agent.name}</span>
          </div>
        );
      },
      size: 180,
    }),
    columnHelper.accessor("dealValue", {
      header: "Deal Value",
      cell: info => <span className="text-sm font-medium text-text-primary">${info.getValue().toLocaleString()}</span>,
      size: 120,
    }),
    columnHelper.accessor("nextFollowUp", {
      header: "Next Follow-up",
      cell: info => (
        <span className="text-sm text-text-secondary">
          {new Date(info.getValue()).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      ),
      size: 140,
    }),
    columnHelper.accessor("industry", { header: "Industry", size: 120 }),
    columnHelper.accessor("country", { header: "Country", size: 120 }),
    columnHelper.accessor("city", { header: "City", size: 120 }),
    
    columnHelper.display({
      id: "actions",
      header: "",
      cell: () => (
        <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface rounded-lg transition-colors focus:outline-none" onClick={(e) => e.stopPropagation()}>
          <MoreHorizontal className="w-4 h-4" />
        </button>
      ),
      size: 60,
      enableHiding: false,
    })
  ], []);

  const table = useReactTable({
    data: leads,
    columns,
    state: { sorting, rowSelection, columnVisibility, columnOrder, globalFilter },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    onGlobalFilterChange: undefined, // State is passed in from parent
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: 'includesString',
    initialState: {
      pagination: { pageSize: 15 }
    }
  });

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-x-auto relative">
        <div className="overflow-x-auto w-full -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar"><table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="sticky top-0 bg-surface z-10 shadow-sm border-b border-border/50">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th 
                    key={header.id} 
                    className="px-4 py-3.5 text-[11px] font-semibold text-text-secondary uppercase tracking-wider select-none relative group bg-surface"
                    style={{ width: header.getSize(), minWidth: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : (
                      <div 
                        className={`flex items-center gap-1 ${header.column.getCanSort() ? 'cursor-pointer hover:text-text-primary transition-colors' : ''}`}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-border/50 bg-bg">
            {table.getRowModel().rows.map(row => (
              <tr 
                key={row.id} 
                onClick={() => onRowClick(row.original)}
                className={`hover:bg-bg/50 transition-colors cursor-pointer group ${row.getIsSelected() ? 'bg-brand-purple/5 hover:bg-brand-purple/10' : ''}`}
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-4 py-3" style={{ width: cell.column.getSize(), minWidth: cell.column.getSize() }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8">
                  <NoResultsState />
                </td>
              </tr>
            )}
          </tbody>
        </table></div>
      </div>
      
      {/* Pagination & Bulk Toolbar Simulation */}
      <div className="p-4 border-t border-border/50 bg-surface flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-10">
        <div className="text-xs text-text-secondary font-medium">
          {Object.keys(rowSelection).length} of {table.getPrePaginationRowModel().rows.length} row(s) selected.
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex rounded-xl gap-2 mr-4">
            <Settings2 className="w-4 h-4" /> View Options
          </Button>
          
          <button 
            className="p-1.5 rounded-lg border border-border/50 text-text-secondary hover:bg-surface-hover hover:text-text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-text-primary px-2">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <button 
            className="p-1.5 rounded-lg border border-border/50 text-text-secondary hover:bg-surface-hover hover:text-text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
