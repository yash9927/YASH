
import { motion, AnimatePresence } from 'framer-motion';
import type { AppNotification } from '../../../mock/notifications/types';
import { NotificationCard } from './NotificationCard';
import { Filter, Search } from 'lucide-react';

interface NotificationListProps {
  notifications: AppNotification[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onMarkRead: (id: string) => void;
  onPin: (id: string) => void;
  onFavorite: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationList({
  notifications,
  searchQuery,
  onSearchChange,
  onMarkRead,
  onPin,
  onFavorite,
  onArchive,
  onDelete
}: NotificationListProps) {
  
  return (
    <div className="flex flex-col h-full bg-surface border border-border/50 rounded-xl shadow-[var(--shadow-card)] overflow-hidden">
      
      {/* Header & Search */}
      <div className="p-4 border-b border-border/50 bg-surface/80 backdrop-blur-md sticky top-0 z-10 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search notifications..." 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-text-primary placeholder:text-text-secondary/50"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-bg border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors">
          <Filter className="w-4 h-4 text-text-secondary" />
          <span>Filters</span>
        </button>
      </div>

      {/* List Area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-bg">
        <AnimatePresence mode="popLayout">
          {notifications.length > 0 ? (
            <div className="space-y-3">
              {notifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.2 }}
                >
                  <NotificationCard 
                    notification={notif}
                    onMarkRead={onMarkRead}
                    onPin={onPin}
                    onFavorite={onFavorite}
                    onArchive={onArchive}
                    onDelete={onDelete}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-64 text-center"
            >
              <div className="w-16 h-16 bg-surface border border-border/50 rounded-full flex items-center justify-center mb-4">
                <Bell className="w-8 h-8 text-text-secondary/50" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">All caught up!</h3>
              <p className="text-sm text-text-secondary mt-1">No notifications found.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { Bell } from 'lucide-react';
