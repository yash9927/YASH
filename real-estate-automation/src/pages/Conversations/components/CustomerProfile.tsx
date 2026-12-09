import { type Conversation } from '../../../mock/conversations/conversations';
import { Mail, Phone, Building, DollarSign, Calendar } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';

export function CustomerProfile({ conv }: { conv: Conversation }) {
  return (
    <div className="p-5">
      <div className="flex flex-col items-center text-center mb-6">
        <Avatar className="w-20 h-20 border-4 border-surface shadow-md rounded-2xl overflow-hidden block bg-bg mb-3">
          <AvatarImage src={conv.avatar} />
          <AvatarFallback className="flex items-center justify-center w-full h-full text-2xl font-bold text-text-secondary">
            {conv.customerName.split(' ').map(n=>n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <h3 className="text-lg font-display font-bold text-text-primary">{conv.customerName}</h3>
        <p className="text-sm text-text-secondary font-medium">{conv.company}</p>
        
        <div className="flex gap-2 mt-3">
          {conv.tags.map(tag => (
            <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-surface-hover border border-border/50 text-text-secondary">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {/* Contact Info */}
        <div className="bg-surface border border-border/50 rounded-[16px] p-4 shadow-sm space-y-3">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Contact Info</h4>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center shrink-0 text-text-secondary">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider">Email</p>
              <p className="text-sm font-medium text-text-primary truncate">{conv.email}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center shrink-0 text-text-secondary">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider">Phone</p>
              <p className="text-sm font-medium text-text-primary truncate">{conv.phone}</p>
            </div>
          </div>
        </div>

        {/* Deal Info */}
        <div className="bg-surface border border-border/50 rounded-[16px] p-4 shadow-sm space-y-3">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Requirements</h4>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1"><Building className="w-3 h-3" /> Property</p>
              <p className="text-sm font-medium text-text-primary mt-0.5 truncate">{conv.propertyInterested}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1"><DollarSign className="w-3 h-3" /> Budget</p>
              <p className="text-sm font-medium text-text-primary mt-0.5">{conv.budget}</p>
            </div>
            <div className="col-span-2">
              <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3 h-3" /> Timeline</p>
              <p className="text-sm font-medium text-text-primary mt-0.5">{conv.timeline}</p>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-surface border border-border/50 rounded-[16px] p-4 shadow-sm">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Agent Notes</h4>
          <p className="text-[13px] text-text-primary leading-relaxed bg-bg p-3 rounded-xl border border-border/50">
            {conv.notes}
          </p>
        </div>
      </div>
    </div>
  );
}
