import { motion } from "framer-motion";
import { ContentContainer } from '../../components/layout/ContentContainer';
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner';
import { QuickActions } from '../../components/dashboard/QuickActions';
import { KPICards } from '../../components/dashboard/KPICards';
import { Pipeline } from '../../components/dashboard/Pipeline';
import { ChartsSection } from '../../components/dashboard/ChartsSection';
import { RecentLeadsTable } from '../../components/dashboard/RecentLeadsTable';
import { AIInsights } from '../../components/dashboard/AIInsights';
import { RightSidebarWidgets } from '../../components/dashboard/RightSidebarWidgets';
import { NotificationDrawer } from '../../components/dashboard/NotificationDrawer';
import { useState } from "react";
import { Bell } from "lucide-react";

export function Dashboard() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <ContentContainer>
      <NotificationDrawer 
        isOpen={isNotificationsOpen} 
        onClose={() => setIsNotificationsOpen(false)} 
      />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[1600px] mx-auto pb-12"
      >
        <div className="flex justify-end mb-4 md:hidden">
          {/* Mobile Notification Trigger - since we can't edit Header */}
          <button 
            onClick={() => setIsNotificationsOpen(true)}
            className="p-2 bg-surface border border-border/50 rounded-full shadow-sm text-text-secondary hover:text-text-primary"
          >
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {/* 12-Column CSS Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Main Content Area (Spans 8 columns on XL) */}
          <div className="xl:col-span-8 flex flex-col gap-6">
            <WelcomeBanner />
            <QuickActions />
            <KPICards />
            <Pipeline />
            <ChartsSection />
            <RecentLeadsTable />
          </div>

          {/* Right Sidebar Area (Spans 4 columns on XL) */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            <AIInsights />
            <RightSidebarWidgets />
            
            {/* Desktop Notification Trigger for Demo Purposes */}
            <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-soft flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-text-primary mb-1">Notifications Demo</h3>
                <p className="text-sm text-text-secondary">Click to test the drawer</p>
              </div>
              <button 
                onClick={() => setIsNotificationsOpen(true)}
                className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Bell className="w-6 h-6" />
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </ContentContainer>
  );
}
