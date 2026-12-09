import { useAdmin } from './hooks/useAdmin';
import { AdminHeader } from './components/AdminHeader';
import { AdminKPIs } from './components/AdminKPIs';
import { AdminNavigation } from './components/AdminNavigation';
import { AdminWorkspace } from './components/AdminWorkspace';
import { SystemInsights } from './components/SystemInsights';

export function Settings() {
  const hook = useAdmin();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full overflow-hidden">
      
      <AdminHeader hook={hook} />
      <AdminKPIs />
      
      {/* 3-Column Interface Container */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-surface border border-border/50 rounded-[24px] shadow-sm relative">
        
        {/* Left Column: Navigation Sidebar */}
        <AdminNavigation hook={hook} />

        {/* Center Column: Dynamic Admin Panels */}
        <AdminWorkspace hook={hook} />

        {/* Right Column: AI Insights & System Live Stats */}
        <SystemInsights />

      </div>

    </div>
  );
}
