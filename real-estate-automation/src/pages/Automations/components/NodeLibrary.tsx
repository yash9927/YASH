
import { Play, Filter, Zap, Target, Mail, MessageSquare, Bot, Plus } from 'lucide-react';
import type { NodeType } from '../../../mock/automations/types';

interface NodeLibraryProps {
  onAddNode: (type: NodeType, title: string) => void;
}

export function NodeLibrary({ onAddNode }: NodeLibraryProps) {
  const categories = [
    {
      title: 'Triggers',
      type: 'TRIGGER' as NodeType,
      icon: <Play className="w-4 h-4" />,
      items: [
        { title: 'New Lead Created', icon: <Target className="w-4 h-4 text-primary" /> },
        { title: 'Lead Score Changed', icon: <Target className="w-4 h-4 text-primary" /> },
        { title: 'No Response', icon: <Play className="w-4 h-4 text-primary" /> },
      ]
    },
    {
      title: 'Conditions',
      type: 'CONDITION' as NodeType,
      icon: <Filter className="w-4 h-4" />,
      items: [
        { title: 'Lead Score Condition', icon: <Filter className="w-4 h-4 text-warning" /> },
        { title: 'Lead Status is...', icon: <Filter className="w-4 h-4 text-warning" /> },
      ]
    },
    {
      title: 'AI Actions',
      type: 'AI' as NodeType,
      icon: <Bot className="w-4 h-4" />,
      items: [
        { title: 'AI Qualify Lead', icon: <Bot className="w-4 h-4 text-success" /> },
        { title: 'AI Detect Intent', icon: <Bot className="w-4 h-4 text-success" /> },
      ]
    },
    {
      title: 'Actions',
      type: 'ACTION' as NodeType,
      icon: <Zap className="w-4 h-4" />,
      items: [
        { title: 'Send Email', icon: <Mail className="w-4 h-4 text-text-secondary" /> },
        { title: 'Send SMS', icon: <MessageSquare className="w-4 h-4 text-text-secondary" /> },
        { title: 'Assign Lead', icon: <Zap className="w-4 h-4 text-text-secondary" /> },
      ]
    }
  ];

  return (
    <div className="w-full lg:w-64 bg-surface border-b lg:border-r border-border/50 flex flex-col h-64 lg:h-[calc(100vh-140px)] shrink-0 overflow-hidden">
      <div className="p-4 border-b border-border/50 bg-bg">
        <h3 className="font-bold text-text-primary">Node Library</h3>
        <p className="text-xs text-text-secondary mt-1">Click to add to workflow</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-6 hidden-scrollbar">
        {categories.map((cat, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-2 mb-3 px-1">
              {cat.icon}
              <h4 className="font-semibold text-text-primary text-sm uppercase tracking-wider">{cat.title}</h4>
            </div>
            <div className="space-y-2">
              {cat.items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => onAddNode(cat.type, item.title)}
                  className="w-full flex items-center justify-between p-3 bg-bg border border-border/50 rounded-lg hover:border-primary/50 hover:bg-surface-hover transition-colors group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-surface rounded-md border border-border">
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium text-text-primary">{item.title}</span>
                  </div>
                  <Plus className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
