import { useDraggable } from '@dnd-kit/core';
import { type Lead } from '../../../mock/leads/leads';
import { MoreHorizontal, GripVertical, Calendar, Mail, Phone } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';

export function PipelineCard({ lead }: { lead: Lead }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: lead.id,
    data: {
      type: 'Lead',
      lead,
    }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: isDragging ? 100 : 1,
    opacity: isDragging ? 0.8 : 1,
  } : undefined;

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`group relative bg-bg border border-border/50 rounded-[16px] p-4 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-brand-purple/40 transition-all duration-300 ${isDragging ? 'rotate-3 scale-105 shadow-xl border-brand-purple z-50' : ''}`}
    >
      {/* Drag Handle & Menu */}
      <div className="absolute top-3 right-2 flex opacity-0 group-hover:opacity-100 transition-opacity">
        <button {...listeners} {...attributes} className="p-1 text-text-secondary hover:text-text-primary cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4" />
        </button>
        <button className="p-1 text-text-secondary hover:text-text-primary">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-start gap-3 mb-3">
        <Avatar className="w-11 h-11 border border-border/50 shadow-sm rounded-xl overflow-hidden">
          <AvatarImage src={lead.avatar} />
          <AvatarFallback className="text-xs font-bold text-text-secondary bg-surface">
            {lead.fullName.split(' ').map((n: string)=>n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0 pr-12 mt-0.5">
          <h4 className="text-[15px] font-display font-semibold text-text-primary truncate leading-tight mb-0.5">{lead.fullName}</h4>
          <p className="text-[11px] font-medium text-text-secondary truncate">{lead.company}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 mt-2">
        <div className="text-sm font-display font-bold text-text-primary">
          ${lead.dealValue.toLocaleString()}
        </div>
        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
          lead.priority === 'High' ? 'bg-danger/10 text-danger' : 
          lead.priority === 'Medium' ? 'bg-amber-500/10 text-amber-600' : 'bg-surface-hover text-text-secondary'
        }`}>
          {lead.priority}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {lead.tags.slice(0, 2).map(tag => (
          <span key={tag} className="px-1.5 py-0.5 rounded-md bg-surface-hover border border-border/50 text-[10px] font-medium text-text-secondary truncate max-w-[80px]">
            {tag}
          </span>
        ))}
        {lead.tags.length > 2 && (
          <span className="px-1.5 py-0.5 rounded-md bg-surface-hover border border-border/50 text-[10px] font-medium text-text-secondary">
            +{lead.tags.length - 2}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex -space-x-1">
           <div className="w-5 h-5 rounded-full bg-brand-purple/20 border border-surface flex items-center justify-center text-[8px] font-bold text-brand-purple z-10" title={lead.assignedTo.name}>
             {lead.assignedTo.name.split(' ').map((n: string)=>n[0]).join('')}
           </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-text-secondary hover:text-brand-purple transition-colors p-1" title="Call">
            <Phone className="w-3.5 h-3.5" />
          </button>
          <button className="text-text-secondary hover:text-brand-purple transition-colors p-1" title="Email">
            <Mail className="w-3.5 h-3.5" />
          </button>
          <button className="text-text-secondary hover:text-brand-purple transition-colors p-1" title="Meeting">
            <Calendar className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
