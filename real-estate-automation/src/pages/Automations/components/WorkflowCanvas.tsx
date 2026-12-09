import React from 'react';
import { ArrowDown, Trash2, Settings, Play, Filter, Zap, Bot } from 'lucide-react';
import type { WorkflowNode } from '../../../mock/automations/types';
import { cn } from '../../../lib/utils/utils';
import { motion } from 'framer-motion';

interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  activeNodeId: string | null;
  onSelectNode: (id: string) => void;
  onDeleteNode: (id: string) => void;
  isTesting: boolean;
}

export function WorkflowCanvas({ nodes, activeNodeId, onSelectNode, onDeleteNode, isTesting }: WorkflowCanvasProps) {
  
  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'TRIGGER': return <Play className="w-5 h-5" />;
      case 'CONDITION': return <Filter className="w-5 h-5" />;
      case 'AI': return <Bot className="w-5 h-5" />;
      case 'ACTION': return <Zap className="w-5 h-5" />;
      default: return <Settings className="w-5 h-5" />;
    }
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'TRIGGER': return 'bg-primary text-bg border-primary';
      case 'CONDITION': return 'bg-warning/10 text-warning border-warning/30';
      case 'AI': return 'bg-success/10 text-success border-success/30';
      case 'ACTION': return 'bg-surface text-text-primary border-border';
      default: return 'bg-surface border-border';
    }
  };

  return (
    <div className="flex-1 bg-bg relative overflow-auto h-[calc(100vh-140px)] flex flex-col items-center py-10 px-4">
      
      {nodes.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-text-secondary text-center max-w-sm">
          <div className="w-16 h-16 bg-surface border border-border rounded-xl flex items-center justify-center mb-4 border-dashed">
            <Plus className="w-8 h-8 opacity-20" />
          </div>
          <p className="font-bold text-lg text-text-primary mb-2">Empty Workflow</p>
          <p className="text-sm">Click a node from the left library to add it to your workflow canvas.</p>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full max-w-md pb-20">
          {nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "relative w-full bg-surface rounded-xl shadow-sm border transition-all cursor-pointer group",
                  activeNodeId === node.id ? "ring-2 ring-primary border-primary" : "border-border/50 hover:border-primary/50"
                )}
                onClick={() => onSelectNode(node.id)}
              >
                {/* Testing Pulse Effect */}
                {isTesting && (
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-primary/20 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.5 }}
                  />
                )}

                <div className="p-4 flex gap-4 items-center">
                  <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center shrink-0 border", getNodeColor(node.type))}>
                    {getNodeIcon(node.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] uppercase font-bold text-text-secondary mb-1">{node.type}</p>
                    <h4 className="font-bold text-text-primary text-sm">{node.title}</h4>
                    {node.description && <p className="text-xs text-text-secondary mt-0.5">{node.description}</p>}
                  </div>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteNode(node.id); }}
                    className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {node.config && Object.keys(node.config).length > 0 && (
                  <div className="px-4 py-2 bg-bg border-t border-border/50 rounded-b-xl text-xs text-text-secondary flex gap-2 truncate">
                    <span className="font-semibold text-primary shrink-0">Configured:</span>
                    <span className="truncate">{JSON.stringify(node.config).replace(/[{""}]/g, ' ')}</span>
                  </div>
                )}
              </motion.div>

              {/* Connecting Line */}
              {index < nodes.length - 1 && (
                <div className="h-10 w-px bg-border my-1 relative">
                  <ArrowDown className="absolute -bottom-2 -translate-x-1/2 left-1/2 w-4 h-4 text-border" />
                </div>
              )}

              {/* End Node Indicator */}
              {index === nodes.length - 1 && (
                <>
                  <div className="h-10 w-px bg-border my-1 relative" />
                  <div className="px-4 py-1.5 rounded-full border border-border bg-surface text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                    End Workflow
                  </div>
                </>
              )}

            </React.Fragment>
          ))}
        </div>
      )}

    </div>
  );
}

// Stub Plus icon since lucide might not be exported above
function Plus(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
}
