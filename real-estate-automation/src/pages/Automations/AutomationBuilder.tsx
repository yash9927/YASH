import { toast } from 'sonner';
import { useState } from 'react';
import { ArrowLeft, Save, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { WorkflowNode, NodeType } from '../../mock/automations/types';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { NodeConfiguration } from './components/NodeConfiguration';
import { NodeLibrary } from './components/NodeLibrary';

export function AutomationBuilder() {
  const navigate = useNavigate();
  const [workflowName, setWorkflowName] = useState('Untitled Workflow');
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleAddNode = (type: NodeType, title: string) => {
    const newNode: WorkflowNode = {
      id: `node_${Date.now()}`,
      type,
      title,
      description: 'New node configuration',
      config: {}
    };
    setNodes([...nodes, newNode]);
    setActiveNodeId(newNode.id);
  };

  const handleUpdateNode = (id: string, updates: Partial<WorkflowNode>) => {
    setNodes(nodes.map(n => n.id === id ? { ...n, ...updates } : n));
  };

  const handleDeleteNode = (id: string) => {
    setNodes(nodes.filter(n => n.id !== id));
    if (activeNodeId === id) setActiveNodeId(null);
  };

  const handleTest = () => {
    if (nodes.length === 0) {
      toast('');
      return;
    }
    setIsTesting(true);
    toast('');
    setTimeout(() => {
      setIsTesting(false);
      toast('');
    }, nodes.length * 1000); // Mock 1 second per node
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Toolbar */}
      <div className="h-16 shrink-0 bg-surface border-b border-border/50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/automation/workflows')}
            className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-border"></div>
          <input 
            type="text" 
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="bg-transparent text-lg font-bold text-text-primary outline-none focus:border-b focus:border-primary border-b border-transparent placeholder-text-secondary px-1 w-32 md:w-auto"
            placeholder="Workflow Name"
          />
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={handleTest}
            disabled={isTesting}
            className="flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-bg border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors disabled:opacity-50"
          >
            <Play className="w-4 h-4 shrink-0" /> <span className="hidden md:inline">{isTesting ? 'Testing...' : 'Test Workflow'}</span>
          </button>
          <button 
            onClick={() => { toast('Workflow Saved & Activated!'); navigate('/app/automation/workflows'); }}
            className="flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Save className="w-4 h-4 shrink-0" /> <span className="hidden md:inline">Save & Activate</span>
          </button>
        </div>
      </div>

      {/* Builder Workspace */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        <NodeLibrary onAddNode={handleAddNode} />
        
        <WorkflowCanvas 
          nodes={nodes}
          activeNodeId={activeNodeId}
          onSelectNode={setActiveNodeId}
          onDeleteNode={handleDeleteNode}
          isTesting={isTesting}
        />
        
        <NodeConfiguration 
          node={nodes.find(n => n.id === activeNodeId) || null} 
          onUpdateNode={handleUpdateNode}
        />
      </div>
    </div>
  );
}
