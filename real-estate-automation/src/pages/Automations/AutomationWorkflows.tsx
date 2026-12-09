import { useState } from 'react';
import { Search, Plus, Play, Pause, Edit, Copy, Trash2, CheckCircle2, Activity, AlertCircle } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { useAppStore } from '../../store/useAppStore';
import type { AutomationWorkflow } from '../../mock/automations/types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils/utils';

export function AutomationWorkflows() {
  const navigate = useNavigate();
  const automations = useAppStore(state => state.workflows);
  const updateWorkflow = useAppStore(state => state.updateWorkflow);
  const deleteWorkflow = useAppStore(state => state.deleteWorkflow);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredAutomations = automations.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          a.trigger.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleToggleStatus = (id: string, currentStatus: string) => {
    updateWorkflow(id, { status: currentStatus === 'Active' ? 'Paused' : 'Active' });
  };

  const handleDelete = (id: string) => {
    deleteWorkflow(id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-success bg-success/10 border-success/20';
      case 'Paused': return 'text-warning bg-warning/10 border-warning/20';
      case 'Error': return 'text-danger bg-danger/10 border-danger/20';
      default: return 'text-text-secondary bg-surface border-border';
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Workflows" 
        description="Create and manage automated processes across your CRM."
        actions={
          <button 
            onClick={() => navigate('/app/automation/workflows/new')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Workflow
          </button>
        }
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search workflows or triggers..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto hidden-scrollbar pb-1">
          {['All', 'Active', 'Paused', 'Error', 'Draft'].map(status => (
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
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Trigger</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Runs</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Success Rate</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Last Run</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-text-secondary uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredAutomations.map(workflow => (
                <tr key={workflow.id} className="hover:bg-surface-hover/50 transition-colors group">
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => navigate(`/app/automation/workflows/${workflow.id}`)}
                      className="text-sm font-bold text-text-primary hover:text-primary transition-colors text-left"
                    >
                      {workflow.name}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    <span className="bg-bg px-2 py-1 rounded border border-border/50">{workflow.trigger}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase border", getStatusColor(workflow.status))}>
                      {workflow.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {workflow.runs.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-sm font-medium text-text-primary">
                      {workflow.successRate >= 95 ? <CheckCircle2 className="w-3 h-3 text-success" /> : 
                       workflow.successRate >= 80 ? <Activity className="w-3 h-3 text-warning" /> : 
                       <AlertCircle className="w-3 h-3 text-danger" />}
                      {workflow.successRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{workflow.lastRun}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {workflow.status === 'Active' ? (
                        <button onClick={() => handleToggleStatus(workflow.id, workflow.status)} className="p-1.5 text-text-secondary hover:text-warning hover:bg-warning/10 rounded-lg transition-colors" title="Pause">
                          <Pause className="w-4 h-4" />
                        </button>
                      ) : (
                        <button onClick={() => handleToggleStatus(workflow.id, workflow.status)} className="p-1.5 text-text-secondary hover:text-success hover:bg-success/10 rounded-lg transition-colors" title="Resume">
                          <Play className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => navigate(`/app/automation/workflows/${workflow.id}`)} className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Duplicate">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(workflow.id)} className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAutomations.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-text-secondary">
                    <Activity className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    <p>No workflows found matching your criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ContentContainer>
  );
}
