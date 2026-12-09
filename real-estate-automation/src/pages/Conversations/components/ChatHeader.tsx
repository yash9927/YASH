import { Phone, Video, MoreVertical, Calendar, Star, CheckCircle2 } from 'lucide-react';
import { type Conversation } from '../../../mock/conversations/conversations';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';
import { Button } from '../../../components/ui/button';

interface ChatHeaderProps {
  conv: Conversation;
}

export function ChatHeader({ conv }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border/50 bg-surface/80 backdrop-blur-md sticky top-0 z-20 shadow-sm h-[72px]">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className="w-12 h-12 border-2 border-surface shadow-sm rounded-xl overflow-hidden block bg-bg">
            <AvatarImage src={conv.avatar} />
            <AvatarFallback className="flex items-center justify-center w-full h-full text-sm font-bold text-text-secondary">
              {conv.customerName.split(' ').map(n=>n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          {conv.status === 'Online' && (
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-surface shadow-sm" />
          )}
        </div>

        <div>
          <h2 className="text-[15px] font-display font-semibold text-text-primary flex items-center gap-2">
            {conv.customerName}
            {conv.leadScore > 90 && <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
          </h2>
          <div className="flex items-center gap-2 text-xs text-text-secondary mt-0.5">
            <span className="font-medium">{conv.company}</span>
            <div className="w-1 h-1 rounded-full bg-border/80" />
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" /> 
              {conv.propertyInterested}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2 mr-2 border-r border-border/50 pr-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Assigned To</p>
            <p className="text-xs font-semibold text-text-primary">{conv.assignedAgent}</p>
          </div>
        </div>

        <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary hover:text-brand-purple hover:border-brand-purple/30 transition-colors">
          <Phone className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary hover:text-brand-purple hover:border-brand-purple/30 transition-colors">
          <Video className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary hover:text-brand-purple hover:border-brand-purple/30 transition-colors">
          <Calendar className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="rounded-xl text-text-secondary">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
