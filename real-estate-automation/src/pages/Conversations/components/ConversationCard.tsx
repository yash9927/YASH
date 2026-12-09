import { type Conversation } from '../../../mock/conversations/conversations';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';

interface ConversationCardProps {
  conv: Conversation;
  isActive: boolean;
  onClick: () => void;
}

export function ConversationCard({ conv, isActive, onClick }: ConversationCardProps) {
  
  // Simple timeAgo logic
  const now = new Date();
  const msgDate = new Date(conv.lastMessageTime);
  const diffInMinutes = Math.floor((now.getTime() - msgDate.getTime()) / 60000);
  
  let timeAgo = '';
  if (diffInMinutes < 1) timeAgo = 'just now';
  else if (diffInMinutes < 60) timeAgo = `${diffInMinutes}m ago`;
  else if (diffInMinutes < 1440) timeAgo = `${Math.floor(diffInMinutes / 60)}h ago`;
  else timeAgo = `${Math.floor(diffInMinutes / 1440)}d ago`;

  return (
    <div 
      onClick={onClick}
      className={`relative group p-4 border-b border-border/50 cursor-pointer transition-all hover:bg-surface-hover ${
        isActive ? 'bg-brand-purple/5 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-brand-purple' : ''
      }`}
    >
      <div className="flex gap-3">
        <div className="relative">
          <Avatar className="w-11 h-11 border border-border/50 shadow-sm rounded-xl overflow-hidden block">
            <AvatarImage src={conv.avatar} />
            <AvatarFallback className="flex items-center justify-center w-full h-full text-xs font-bold text-text-secondary bg-surface">
              {conv.customerName.split(' ').map(n=>n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          {conv.status === 'Online' && (
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-bg shadow-sm" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-0.5">
            <h4 className={`text-sm truncate font-semibold pr-2 ${conv.unreadCount > 0 ? 'text-text-primary' : 'text-text-secondary'}`}>
              {conv.customerName}
            </h4>
            <span className="text-[10px] text-text-secondary whitespace-nowrap shrink-0">
              {timeAgo}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <p className={`text-xs truncate pr-4 ${conv.unreadCount > 0 ? 'font-bold text-text-primary' : 'text-text-secondary'}`}>
              {conv.isTyping ? <span className="text-brand-purple italic">typing...</span> : conv.lastMessage}
            </p>
            {conv.unreadCount > 0 && (
              <div className="w-4 h-4 rounded-full bg-brand-purple text-white flex items-center justify-center text-[9px] font-bold shrink-0 shadow-sm">
                {conv.unreadCount}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-surface-hover text-text-secondary border border-border/50">
              {conv.channel}
            </span>
            {conv.tags.slice(0, 1).map(tag => (
              <span key={tag} className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple border border-brand-purple/20 truncate max-w-[80px]">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
