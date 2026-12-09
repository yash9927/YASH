import type { AppNotification } from '../../../mock/notifications/types';
import { 
  Users, CreditCard, Building, FileText, CheckSquare, 
  Calendar, Settings, Zap, Bot, Star, Pin, CheckCircle, Clock, Archive, Trash2, MoreHorizontal
} from 'lucide-react';
import { cn } from '../../../lib/utils/utils';

interface NotificationCardProps {
  notification: AppNotification;
  onMarkRead: (id: string) => void;
  onPin: (id: string) => void;
  onFavorite: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationCard({ 
  notification, onMarkRead, onPin, onFavorite, onArchive, onDelete 
}: NotificationCardProps) {
  
  const getIcon = (module: string) => {
    switch (module) {
      case 'leads': return Users;
      case 'deals': return CreditCard;
      case 'properties': return Building;
      case 'documents': return FileText;
      case 'tasks': return CheckSquare;
      case 'meetings': return Calendar;
      case 'system': return Settings;
      case 'automation': return Zap;
      case 'ai': return Bot;
      default: return Bell;
    }
  };

  const Icon = getIcon(notification.module);
  const isUnread = notification.status === 'unread';

  return (
    <div className={cn(
      "group relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 hover:shadow-[var(--shadow-card)]",
      isUnread ? "bg-surface border-primary/20 shadow-sm" : "bg-bg border-border/50",
      notification.isPinned && "border-l-4 border-l-warning"
    )}>
      
      {/* Unread Indicator */}
      {isUnread && (
        <div className="absolute top-4 left-1.5 w-2 h-2 rounded-full bg-primary animate-pulse" />
      )}

      {/* Module Icon */}
      <div className={cn(
        "shrink-0 w-10 h-10 rounded-full flex items-center justify-center border",
        isUnread ? "bg-primary/10 border-primary/20 text-primary" : "bg-surface border-border text-text-secondary"
      )}>
        <Icon className="w-5 h-5" />
      </div>

      {/* Content Area */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h4 className={cn("text-sm font-semibold truncate pr-4", isUnread ? "text-text-primary" : "text-text-secondary")}>
            {notification.title}
          </h4>
          <span className="text-xs text-text-secondary whitespace-nowrap">
            {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        <p className="text-sm text-text-secondary line-clamp-2 mb-2">
          {notification.description}
        </p>

        {/* Footer Actions / Context */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {notification.relatedUser && (
              <div className="flex items-center gap-1.5 bg-surface border border-border/50 rounded-full px-2 py-0.5">
                {notification.relatedUser.avatar ? (
                  <img src={notification.relatedUser.avatar} alt="Avatar" className="w-4 h-4 rounded-full" />
                ) : (
                  <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-[8px] font-bold text-primary">{notification.relatedUser.name.charAt(0)}</span>
                  </div>
                )}
                <span className="text-xs font-medium text-text-secondary">{notification.relatedUser.name}</span>
              </div>
            )}
            
            {notification.actions && notification.actions.map((action, idx) => (
              <button 
                key={idx}
                className="text-xs font-medium text-primary hover:text-primary-hover bg-primary/10 hover:bg-primary/20 px-3 py-1 rounded-md transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Quick Actions (Hover Reveal) */}
          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity bg-surface p-1 rounded-lg border border-border shadow-sm absolute right-4 bottom-3">
            <button onClick={() => onMarkRead(notification.id)} className="p-1.5 text-text-secondary hover:text-primary rounded hover:bg-surface-hover tooltip-trigger" title="Mark Read">
              <CheckCircle className="w-4 h-4" />
            </button>
            <button onClick={() => onPin(notification.id)} className={cn("p-1.5 rounded hover:bg-surface-hover tooltip-trigger", notification.isPinned ? "text-warning" : "text-text-secondary hover:text-warning")} title="Pin">
              <Pin className="w-4 h-4" />
            </button>
            <button onClick={() => onFavorite(notification.id)} className={cn("p-1.5 rounded hover:bg-surface-hover tooltip-trigger", notification.isFavorite ? "text-warning" : "text-text-secondary hover:text-warning")} title="Favorite">
              <Star className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-border/50 mx-1" />
            <button onClick={() => onArchive(notification.id)} className="p-1.5 text-text-secondary hover:text-primary rounded hover:bg-surface-hover tooltip-trigger" title="Archive">
              <Archive className="w-4 h-4" />
            </button>
            <button onClick={() => onDelete(notification.id)} className="p-1.5 text-text-secondary hover:text-danger rounded hover:bg-danger/10 tooltip-trigger" title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Temporary Bell import for default fallback
import { Bell } from 'lucide-react';
