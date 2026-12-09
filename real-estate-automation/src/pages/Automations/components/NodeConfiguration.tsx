import { toast } from 'sonner';

import { Settings2, Save } from 'lucide-react';
import type { WorkflowNode } from '../../../mock/automations/types';

interface NodeConfigurationProps {
  node: WorkflowNode | null;
  onUpdateNode: (id: string, updates: Partial<WorkflowNode>) => void;
}

export function NodeConfiguration({ node, onUpdateNode }: NodeConfigurationProps) {
  
  if (!node) {
    return (
      <div className="w-full lg:w-80 bg-surface border-t lg:border-t-0 lg:border-l border-border/50 min-h-[300px] lg:h-[calc(100vh-140px)] flex flex-col items-center justify-center text-text-secondary shrink-0">
        <Settings2 className="w-12 h-12 mb-4 opacity-20" />
        <p className="font-medium text-text-primary mb-1">Configuration</p>
        <p className="text-sm text-center px-6">Select a node from the canvas to view and edit its settings.</p>
      </div>
    );
  }

  const handleConfigChange = (key: string, value: any) => {
    onUpdateNode(node.id, { config: { ...node.config, [key]: value } });
  };

  return (
    <div className="w-full lg:w-80 bg-surface border-t lg:border-t-0 lg:border-l border-border/50 flex flex-col min-h-[400px] lg:h-[calc(100vh-140px)] shrink-0 overflow-hidden">
      <div className="p-4 border-b border-border/50 bg-bg flex justify-between items-center">
        <div>
          <h3 className="font-bold text-text-primary">Configure Node</h3>
          <p className="text-xs text-text-secondary mt-1">{node.title}</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        <div>
          <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Node Title</label>
          <input 
            type="text" 
            value={node.title}
            onChange={(e) => onUpdateNode(node.id, { title: e.target.value })}
            className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Description</label>
          <textarea 
            value={node.description}
            onChange={(e) => onUpdateNode(node.id, { description: e.target.value })}
            className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none resize-none h-20"
          />
        </div>

        {/* Dynamic configuration based on type (Mock implementation) */}
        
        {node.type === 'TRIGGER' && (
          <div className="space-y-4 pt-4 border-t border-border/50">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Lead Source</label>
              <select 
                value={node.config?.source || ''}
                onChange={(e) => handleConfigChange('source', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value="">Any Source</option>
                <option value="Website">Website</option>
                <option value="Zillow">Zillow</option>
                <option value="Manual">Manual Entry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Property Type</label>
              <select 
                value={node.config?.propertyType || ''}
                onChange={(e) => handleConfigChange('propertyType', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value="">Any Type</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>
        )}

        {node.type === 'CONDITION' && (
          <div className="space-y-4 pt-4 border-t border-border/50">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Field</label>
              <select 
                value={node.config?.field || ''}
                onChange={(e) => handleConfigChange('field', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value="score">Lead Score</option>
                <option value="budget">Budget</option>
                <option value="intent">Intent</option>
              </select>
            </div>
            <div className="flex gap-2">
              <select 
                value={node.config?.operator || '>'}
                onChange={(e) => handleConfigChange('operator', e.target.value)}
                className="w-1/3 px-2 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value=">">&gt;</option>
                <option value="<">&lt;</option>
                <option value="=">=</option>
              </select>
              <input 
                type="text" 
                placeholder="Value"
                value={node.config?.value || ''}
                onChange={(e) => handleConfigChange('value', e.target.value)}
                className="w-2/3 px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              />
            </div>
          </div>
        )}

        {node.type === 'AI' && (
          <div className="space-y-4 pt-4 border-t border-border/50">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Minimum Confidence</label>
              <div className="flex items-center gap-3">
                <input 
                  type="range" 
                  min="50" max="99" 
                  value={node.config?.minConfidence || 80}
                  onChange={(e) => handleConfigChange('minConfidence', parseInt(e.target.value))}
                  className="w-full"
                />
                <span className="text-sm font-bold text-primary w-10">{node.config?.minConfidence || 80}%</span>
              </div>
            </div>
          </div>
        )}

        {node.type === 'ACTION' && (
          <div className="space-y-4 pt-4 border-t border-border/50">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Assign To</label>
              <select 
                value={node.config?.assignTo || ''}
                onChange={(e) => handleConfigChange('assignTo', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value="Round Robin">Round Robin</option>
                <option value="Senior Agent">Senior Agent</option>
                <option value="Specific Team">Specific Team</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Template (if Email/SMS)</label>
              <select 
                value={node.config?.template || ''}
                onChange={(e) => handleConfigChange('template', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              >
                <option value="">None</option>
                <option value="Welcome">Welcome Template</option>
                <option value="FollowUp_1">Follow-up 1</option>
              </select>
            </div>
          </div>
        )}

      </div>
      
      <div className="p-4 border-t border-border/50 bg-bg">
        <button 
          onClick={() => { toast('') }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-surface border border-border text-text-primary text-sm font-bold rounded-lg hover:bg-surface-hover transition-colors"
        >
          <Save className="w-4 h-4" /> Save Node
        </button>
      </div>
    </div>
  );
}
