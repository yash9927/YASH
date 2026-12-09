import { useState, useMemo } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { Settings, RefreshCw, CheckCircle2 } from 'lucide-react';
import { mockNotifications } from '../../mock/notifications/notifications';
import { mockActivities } from '../../mock/notifications/activities';
import { SummaryCards } from './components/SummaryCards';
import { NotificationSidebar } from './components/NotificationSidebar';
import { NotificationList } from './components/NotificationList';
import { ActivityTimeline } from './components/ActivityTimeline';
import { AIInsightsCard } from './components/AIInsightsCard';
import { NotificationSettingsModal } from './components/NotificationSettingsModal';
import type { AppNotification } from '../../mock/notifications/types';

export function Notifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Filter and sort notifications
  const filteredNotifications = useMemo(() => {
    let result = [...notifications];

    // Category Filter
    if (activeCategory !== 'all') {
      if (activeCategory === 'unread') {
        result = result.filter(n => n.status === 'unread');
      } else if (activeCategory === 'archived') {
        result = result.filter(n => n.status === 'archived');
      } else if (activeCategory === 'mentions') {
        // Mock mentions logic: title contains mention or description
        result = result.filter(n => n.description.includes('@'));
      } else {
        result = result.filter(n => n.module === activeCategory);
      }
    } else {
      // If 'all', hide archived by default
      result = result.filter(n => n.status !== 'archived');
    }

    // Search Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [notifications, activeCategory, searchQuery]);

  // Actions
  const handleMarkRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'read' } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, status: 'read' })));
  };

  const handlePin = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };

  const handleFavorite = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isFavorite: !n.isFavorite } : n));
  };

  const handleArchive = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'archived' } : n));
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Notification Center" 
        description="Stay updated with every important activity across your CRM."
        actions={
          <div className="flex items-center gap-2">
            <button 
              onClick={handleMarkAllRead}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Mark All Read
            </button>
            <button 
              className="p-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        }
      />

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-280px)] min-h-[500px]">
        {/* Left: Categories */}
        <div className="hidden lg:block lg:col-span-1">
          <NotificationSidebar 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />
        </div>

        {/* Center: Feed */}
        <div className="lg:col-span-2 h-full">
          <NotificationList 
            notifications={filteredNotifications}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onMarkRead={handleMarkRead}
            onPin={handlePin}
            onFavorite={handleFavorite}
            onArchive={handleArchive}
            onDelete={handleDelete}
          />
        </div>

        {/* Right: Activity & Insights */}
        <div className="hidden lg:flex flex-col gap-6 lg:col-span-1 h-full">
          <ActivityTimeline activities={mockActivities} />
          <AIInsightsCard />
        </div>
      </div>

      <NotificationSettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </ContentContainer>
  );
}
