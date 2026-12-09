import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, Check, CheckCircle2 } from "lucide-react";
import { mockNotifications } from "../../mock/dashboard/notifications";
import { useState } from "react";

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDrawer({ isOpen, onClose }: NotificationDrawerProps) {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isUnread: false })));
  };

  const removeNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-text-primary/20 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%", boxShadow: "-10px 0 30px rgba(0,0,0,0)" }}
            animate={{ x: 0, boxShadow: "-10px 0 30px rgba(0,0,0,0.1)" }}
            exit={{ x: "100%", boxShadow: "-10px 0 30px rgba(0,0,0,0)" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full max-w-sm bg-surface border-l border-border/50 z-[101] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-display font-semibold text-text-primary tracking-tight">Notifications</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3 border-b border-border/50 flex justify-between items-center bg-bg/50">
              <span className="text-sm font-medium text-text-secondary">
                {notifications.filter(n => n.isUnread).length} Unread
              </span>
              <button 
                onClick={markAllRead}
                className="text-sm font-medium text-brand-purple hover:text-brand-magenta transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark all read
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence>
                {notifications.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex flex-col items-center justify-center h-full text-text-secondary space-y-4 pb-20"
                  >
                    <div className="w-16 h-16 rounded-full bg-surface-hover flex items-center justify-center">
                      <Check className="w-8 h-8 text-border" />
                    </div>
                    <p className="font-medium">You're all caught up!</p>
                  </motion.div>
                ) : (
                  notifications.map(notification => (
                    <motion.div
                      key={notification.id}
                      layout
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      className={`relative p-4 rounded-2xl border transition-all ${
                        notification.isUnread 
                          ? 'bg-bg border-brand-purple/30 shadow-sm' 
                          : 'bg-surface-hover border-border/50 opacity-70'
                      }`}
                    >
                      {notification.isUnread && (
                        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-brand-purple" />
                      )}
                      <div className="pr-6">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                            notification.type === 'Alert' ? 'bg-amber-500/10 text-amber-600' :
                            notification.type === 'Insight' ? 'bg-brand-purple/10 text-brand-purple' :
                            'bg-blue-500/10 text-blue-600'
                          }`}>
                            {notification.type}
                          </span>
                          <span className="text-xs text-text-secondary">{notification.time}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-text-primary mb-1">{notification.title}</h4>
                        <p className="text-sm text-text-secondary leading-relaxed">{notification.message}</p>
                      </div>
                      
                      <div className="mt-3 flex justify-end">
                        <button 
                          onClick={() => removeNotification(notification.id)}
                          className="text-xs font-medium text-danger hover:text-danger/80 transition-colors"
                        >
                          Dismiss
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
