import { useDroppable } from '@dnd-kit/core';
import { type Lead } from '../../../mock/leads/leads';
import { PipelineCard } from './PipelineCard';

interface PipelineColumnProps {
  stage: string;
  leads: Lead[];
}

export function PipelineColumn({ stage, leads }: PipelineColumnProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: stage,
    data: {
      type: 'Column',
      stage,
    }
  });

  const totalValue = leads.reduce((sum, lead) => sum + lead.dealValue, 0);

  // Stage colors based on name
  const getStageColor = (s: string) => {
    switch (s) {
      case 'New Lead': return 'bg-blue-500 text-blue-500';
      case 'Contacted': return 'bg-purple-500 text-purple-500';
      case 'Qualified': return 'bg-amber-500 text-amber-500';
      case 'Proposal Sent': return 'bg-indigo-500 text-indigo-500';
      case 'Negotiation': return 'bg-orange-500 text-orange-500';
      case 'Won': return 'bg-emerald-500 text-emerald-500';
      case 'Lost': return 'bg-danger text-danger';
      default: return 'bg-text-secondary text-text-secondary';
    }
  };

  const colorClass = getStageColor(stage);

  return (
    <div className="flex flex-col w-[340px] shrink-0 h-full bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
      {/* Column Header */}
      <div className="mb-5 pb-3 border-b border-border/50 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${colorClass.split(' ')[0]}`} />
            <h3 className="font-semibold text-text-primary tracking-tight text-sm uppercase">{stage}</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-hover border border-border/50 text-[10px] font-bold text-text-secondary">
            {leads.length}
          </span>
        </div>
        
        <div className="text-xl font-display font-bold text-text-primary tracking-tight">
          ${totalValue.toLocaleString()}
        </div>
      </div>

      {/* Droppable Area */}
      <div 
        ref={setNodeRef}
        className={`flex-1 flex flex-col gap-3 rounded-[16px] p-1 -mx-1 transition-all duration-300 pb-4 ${isOver ? 'bg-brand-purple/5 ring-1 ring-inset ring-brand-purple/20 shadow-[inset_0_4px_12px_rgba(0,0,0,0.02)]' : ''}`}
      >
        {leads.map(lead => (
          <PipelineCard key={lead.id} lead={lead} />
        ))}
        {leads.length === 0 && (
          <div className={`border-2 border-dashed border-border/50 rounded-xl h-24 flex items-center justify-center text-xs text-text-secondary font-medium transition-colors ${isOver ? 'border-brand-purple/50 text-brand-purple bg-brand-purple/5' : ''}`}>
            Drop leads here
          </div>
        )}
      </div>
    </div>
  );
}
