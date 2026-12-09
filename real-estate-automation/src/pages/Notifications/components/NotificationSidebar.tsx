
import { 
  Bell, Mail, MessageSquare, CheckSquare, Calendar, Users, 
  Building, FileText, Clock, Zap, BarChart2, Shield, CreditCard, 
  Settings, Bot, Archive
} from 'lucide-react';
import { cn } from '../../../lib/utils/utils';

const categories = [
  { id: 'all', label: 'All Notifications', icon: Bell, count: 12 },
  { id: 'unread', label: 'Unread', icon: Mail, count: 8 },
  { id: 'mentions', label: 'Mentions', icon: MessageSquare, count: 4 },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, count: 2 },
  { id: 'meetings', label: 'Meetings', icon: Calendar, count: 1 },
  { id: 'leads', label: 'Leads', icon: Users, count: 3 },
  { id: 'deals', label: 'Deals', icon: CreditCard, count: 1 },
  { id: 'properties', label: 'Properties', icon: Building, count: 0 },
  { id: 'documents', label: 'Documents', icon: FileText, count: 2 },
  { id: 'approvals', label: 'Approvals', icon: Clock, count: 2 },
  { id: 'automation', label: 'Automation', icon: Zap, count: 0 },
  { id: 'reports', label: 'Reports', icon: BarChart2, count: 0 },
  { id: 'security', label: 'Security', icon: Shield, count: 0 },
  { id: 'billing', label: 'Billing', icon: CreditCard, count: 0 },
  { id: 'system', label: 'System', icon: Settings, count: 1 },
  { id: 'ai', label: 'AI Assistant', icon: Bot, count: 1 },
  { id: 'archived', label: 'Archived', icon: Archive, count: 45 },
];

interface NotificationSidebarProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

export function NotificationSidebar({ activeCategory, onCategoryChange }: NotificationSidebarProps) {
  return (
    <div className="w-full h-[calc(100vh-200px)] overflow-y-auto pr-2 custom-scrollbar">
      <div className="space-y-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
              )}
            >
              <div className="flex items-center gap-3">
                <cat.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-text-secondary")} />
                <span>{cat.label}</span>
              </div>
              {cat.count > 0 && (
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full font-bold",
                  isActive ? "bg-primary text-bg" : "bg-border text-text-primary"
                )}>
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
