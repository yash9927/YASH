import { type PropertyTimelineEvent } from '../../../mock/properties/propertyRelations';
import { PlusCircle, FileText, User, Tag, Eye, Share2, Edit2 } from 'lucide-react';
import dayjs from 'dayjs';

export function PropertyTimeline({ events }: { events: PropertyTimelineEvent[] }) {
  
  const getIcon = (type: PropertyTimelineEvent['type']) => {
    switch(type) {
      case 'Created': return <PlusCircle className="w-4 h-4 text-brand-purple" />;
      case 'Document Uploaded': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'Lead Assigned': return <User className="w-4 h-4 text-amber-500" />;
      case 'Status Change': return <Tag className="w-4 h-4 text-success" />;
      case 'Viewed': return <Eye className="w-4 h-4 text-indigo-500" />;
      case 'Shared': return <Share2 className="w-4 h-4 text-pink-500" />;
      case 'Updated': return <Edit2 className="w-4 h-4 text-orange-500" />;
      default: return <div className="w-2 h-2 rounded-full bg-border" />;
    }
  };

  return (
    <div className="space-y-6">
      {events.map((event, i) => (
        <div key={event.id} className="flex gap-4 relative">
          {i !== events.length - 1 && <div className="absolute left-[19px] top-10 bottom-[-24px] w-px bg-border/50" />}
          
          <div className="w-10 h-10 rounded-full bg-surface border-2 border-border/50 flex items-center justify-center shrink-0 z-10 shadow-sm">
            {getIcon(event.type)}
          </div>
          
          <div className="flex-1 bg-surface border border-border/50 rounded-2xl p-4 shadow-sm group hover:border-brand-purple/30 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-text-primary uppercase tracking-wider">{event.type}</span>
              <span className="text-[10px] text-text-secondary font-medium">{dayjs(event.timestamp).format('MMM D, h:mm A')}</span>
            </div>
            <p className="text-sm text-text-secondary">
              <span className="font-bold text-text-primary">{event.user}</span> {event.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
