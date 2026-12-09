import { useState } from 'react';
import { Search, Activity, CheckCircle2, AlertCircle, Eye } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockRuns } from '../../mock/automations/automations';
import type { AutomationRun } from '../../mock/automations/types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils/utils';
import { RunDetailsDrawer } from './components/RunDetailsDrawer';

export function AutomationRuns() {
  const _navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRun, setSelectedRun] = useState<AutomationRun | null>(null);

  const filteredRuns = mockRuns.filter(r => {
    const matchesSearch = r.workflowName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (r.leadName && r.leadName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Success': return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'Failed': return <AlertCircle className="w-4 h-4 text-danger" />;
      default: return <Activity className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Automation Runs" 
        description="Monitor every workflow execution in real-time."
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search runs by workflow or lead..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto hidden-scrollbar pb-1">
          {['All', 'Success', 'Failed', 'Running'].map(status => (
            <button 
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                statusFilter === status 
                  ? 'bg-primary text-bg' 
                  : 'bg-surface border border-border text-text-secondary hover:bg-surface-hover'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Workflow</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Target Lead</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Started At</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Duration</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredRuns.map(run => (
                <tr 
                  key={run.id} 
                  className="hover:bg-surface-hover/50 transition-colors cursor-pointer group"
                  onClick={() => setSelectedRun(run)}
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-text-primary">{run.workflowName}</span>
                  </td>
                  <td className="px-6 py-4">
                    {run.leadName ? (
                      <span className="text-sm text-text-secondary hover:text-primary transition-colors">{run.leadName}</span>
                    ) : (
                      <span className="text-sm text-text-secondary italic">System</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(run.status)}
                      <span className={cn("text-sm font-bold", run.status === 'Failed' ? 'text-danger' : 'text-text-primary')}>{run.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {new Date(run.startedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {run.duration}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Eye className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </td>
                </tr>
              ))}
              {filteredRuns.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-text-secondary">
                    <Activity className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    <p>No runs found matching your criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <RunDetailsDrawer 
        run={selectedRun} 
        onClose={() => setSelectedRun(null)} 
      />
    </ContentContainer>
  );
}
