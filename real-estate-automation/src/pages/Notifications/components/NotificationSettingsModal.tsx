import React from 'react';
import { X, Monitor, Smartphone, Mail, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils/utils';

interface NotificationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationSettingsModal({ isOpen, onClose }: NotificationSettingsModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-surface border border-border/50 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-border/50">
            <div>
              <h2 className="text-lg font-bold text-text-primary">Notification Settings</h2>
              <p className="text-sm text-text-secondary mt-1">Manage how and where you receive alerts.</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
            
            {/* Channels */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Delivery Channels</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <ToggleSetting icon={Monitor} title="Desktop Push" defaultChecked />
                <ToggleSetting icon={Mail} title="Email Digest" defaultChecked />
                <ToggleSetting icon={Smartphone} title="SMS Alerts" />
                <ToggleSetting icon={MessageSquare} title="Slack Integration" defaultChecked />
              </div>
            </div>

            {/* Event Types */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Event Types</h3>
              <div className="space-y-1">
                <EventSetting title="New Leads & Assignments" description="When a lead is assigned to you or enters your pipeline." defaultChecked />
                <EventSetting title="Deal Stage Changes" description="When deals move to won, lost, or need approval." defaultChecked />
                <EventSetting title="Meeting Alerts" description="Reminders 15 minutes before meetings start." defaultChecked />
                <EventSetting title="Task Deadlines" description="When tasks are overdue or due today." defaultChecked />
                <EventSetting title="AI Smart Insights" description="Suggestions, follow-up alerts, and risk detections." defaultChecked />
                <EventSetting title="System Updates" description="Platform maintenance, updates, and security alerts." />
              </div>
            </div>
          </div>

          <div className="p-5 border-t border-border/50 bg-bg flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-primary bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-bg bg-primary rounded-lg hover:bg-primary-hover transition-colors">
              Save Preferences
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function ToggleSetting({ icon: Icon, title, defaultChecked = false }: { icon: any, title: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-3 border border-border/50 rounded-lg bg-bg">
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 text-text-secondary" />
        <span className="text-sm font-medium text-text-primary">{title}</span>
      </div>
      <button 
        onClick={() => setChecked(!checked)}
        className={cn(
          "w-9 h-5 rounded-full transition-colors relative",
          checked ? "bg-primary" : "bg-border"
        )}
      >
        <div className={cn(
          "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform shadow-sm",
          checked ? "translate-x-4" : "translate-x-0"
        )} />
      </button>
    </div>
  );
}

function EventSetting({ title, description, defaultChecked = false }: { title: string, description: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-start justify-between p-3 hover:bg-surface-hover rounded-lg transition-colors">
      <div className="pr-4">
        <h4 className="text-sm font-medium text-text-primary">{title}</h4>
        <p className="text-xs text-text-secondary mt-0.5">{description}</p>
      </div>
      <button 
        onClick={() => setChecked(!checked)}
        className={cn(
          "shrink-0 w-9 h-5 rounded-full transition-colors relative mt-1",
          checked ? "bg-primary" : "bg-border"
        )}
      >
        <div className={cn(
          "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform shadow-sm",
          checked ? "translate-x-4" : "translate-x-0"
        )} />
      </button>
    </div>
  );
}
