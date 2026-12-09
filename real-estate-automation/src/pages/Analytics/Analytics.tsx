import { useAnalytics } from './hooks/useAnalytics';
import { AnalyticsHeader } from './components/AnalyticsHeader';
import { FilterPanel } from './components/FilterPanel';
import { KPICards } from './components/KPICards';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { SavedReports } from './components/SavedReports';
import { ExportModal } from './components/ExportModal';

export function Analytics() {
  const hook = useAnalytics();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full overflow-y-auto custom-scrollbar">
      <AnalyticsHeader hook={hook} />
      <FilterPanel hook={hook} />
      <KPICards />
      <ExecutiveDashboard />
      <SavedReports hook={hook} />
      
      <ExportModal isOpen={hook.isExportOpen} onClose={() => hook.setIsExportOpen(false)} />
    </div>
  );
}
