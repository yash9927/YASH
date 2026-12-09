import { useState } from 'react';
import { Zap, Activity, CheckCircle2, AlertCircle, Play, Pause, Copy, Edit, Trash2 } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { AutomationKpiCard } from './components/AutomationKpiCard';
import { mockRuns } from '../../mock/automations/automations';
import { useAppStore } from '../../store/useAppStore';
import type { AutomationWorkflow } from '../../mock/automations/types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils/utils';
import { motion } from 'framer-motion';

export function AutomationsCenter() {
  const navigate = useNavigate();
  const automations = useAppStore(state => state.workflows);
  const updateWorkflow = useAppStore(state => state.updateWorkflow);

  const activeCount = automations.filter(a => a.status === 'Active').length;
  const runsToday = 2412; // Mock total runs
  const successRate = 97.8;
  const leadsAutomated = 1845;

  const handleToggleStatus = (id: string, currentStatus: string) => {
    updateWorkflow(id, { status: currentStatus === 'Active' ? 'Paused' : 'Active' });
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
        title="Automation" 
        description="Automate repetitive CRM tasks and keep every lead moving forward."
        actions={
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/app/automation/templates')}
              className="px-4 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              Templates
            </button>
            <button 
              onClick={() => navigate('/app/automation/runs')}
              className="px-4 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              View Runs
            </button>
            <button 
              onClick={() => navigate('/app/automation/workflows/new')}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
            >
              <Zap className="w-4 h-4" /> Create Workflow
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <AutomationKpiCard 
          title="Active Workflows" 
          value={activeCount.toString()} 
          change="+2" 
          trend="up" 
          icon={<Zap className="w-5 h-5 text-primary" />} 
        />
        <AutomationKpiCard 
          title="Automation Runs" 
          value={runsToday.toLocaleString()} 
          change="+15.4%" 
          trend="up" 
          icon={<Activity className="w-5 h-5 text-primary" />} 
        />
        <AutomationKpiCard 
          title="Success Rate" 
          value={`${successRate}%`} 
          change="+0.2%" 
          trend="up" 
          icon={<CheckCircle2 className="w-5 h-5 text-success" />} 
        />
        <AutomationKpiCard 
          title="Leads Automated" 
          value={leadsAutomated.toLocaleString()} 
          change="+8.1%" 
          trend="up" 
          icon={<AlertCircle className="w-5 h-5 text-primary" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Active Automations List */}
        <div className="lg:col-span-2 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col">
          <div className="p-5 border-b border-border/50 flex justify-between items-center">
            <h3 className="font-bold text-text-primary">Important Workflows</h3>
            <button onClick={() => navigate('/app/automation/workflows')} className="text-sm font-medium text-primary hover:text-primary-hover transition-colors">
              View All
            </button>
          </div>
          <div className="flex-1 divide-y divide-border/50">
            {automations.slice(0, 3).map((workflow) => (
              <div key={workflow.id} className="p-5 hover:bg-surface-hover/50 transition-colors group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold text-text-primary text-base">{workflow.name}</h4>
                      <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase border", getStatusColor(workflow.status))}>
                        {workflow.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                      <span className="text-xs font-medium text-text-secondary bg-bg px-2 py-1 rounded border border-border/50">
                        Trigger: {workflow.trigger}
                      </span>
                      <span className="text-xs text-text-secondary flex items-center gap-1">
                        <Activity className="w-3 h-3" /> {workflow.runs.toLocaleString()} runs
                      </span>
                      <span className="text-xs text-text-secondary flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-success" /> {workflow.successRate}% success
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {workflow.status === 'Active' ? (
                      <button onClick={() => handleToggleStatus(workflow.id, workflow.status)} className="p-2 text-text-secondary hover:text-warning hover:bg-warning/10 rounded-lg transition-colors" title="Pause">
                        <Pause className="w-4 h-4" />
                      </button>
                    ) : (
                      <button onClick={() => handleToggleStatus(workflow.id, workflow.status)} className="p-2 text-text-secondary hover:text-success hover:bg-success/10 rounded-lg transition-colors" title="Resume">
                        <Play className="w-4 h-4" />
                      </button>
                    )}
                    <button onClick={() => navigate(`/app/automation/workflows/${workflow.id}`)} className="p-2 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Duplicate">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col">
          <div className="p-5 border-b border-border/50 flex justify-between items-center">
            <h3 className="font-bold text-text-primary">Live Activity</h3>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-4 overflow-y-auto max-h-[400px]">
            {mockRuns.slice(0, 5).map((run, index) => (
              <motion.div 
                key={run.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-3"
              >
                <div className={cn(
                  "mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                  run.status === 'Success' ? 'bg-success/10 text-success border-success/20' : 
                  run.status === 'Failed' ? 'bg-danger/10 text-danger border-danger/20' : 
                  'bg-primary/10 text-primary border-primary/20'
                )}>
                  {run.status === 'Success' ? <CheckCircle2 className="w-4 h-4" /> : 
                   run.status === 'Failed' ? <AlertCircle className="w-4 h-4" /> : 
                   <Activity className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Workflow "{run.workflowName}" {run.status === 'Success' ? 'completed' : run.status === 'Failed' ? 'failed' : 'running'}
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {run.leadName ? `For ${run.leadName} • ` : ''}
                    {new Date(run.startedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
