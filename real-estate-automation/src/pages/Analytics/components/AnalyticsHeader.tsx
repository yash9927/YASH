import { Download, Settings, RefreshCw, Calendar } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useAnalytics } from '../hooks/useAnalytics';

export function AnalyticsHeader({ hook }: { hook: ReturnType<typeof useAnalytics> }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Reports & Analytics</h1>
        <p className="text-sm text-text-secondary mt-0.5">Business intelligence for your CRM.</p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-text-secondary hover:text-text-primary rounded-xl">
          <RefreshCw className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-text-secondary hover:text-text-primary rounded-xl">
          <Settings className="w-4 h-4" />
        </Button>
        
        <div className="border-l border-border/50 pl-2 ml-1 flex items-center gap-2">
          <Button variant="outline" className="gap-2 rounded-xl text-sm font-bold h-10 hidden md:flex border-border/50 shadow-sm">
            <Calendar className="w-4 h-4" /> Schedule Report
          </Button>
          
          <Button 
            onClick={() => hook.setIsExportOpen(true)}
            className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold"
          >
            <Download className="w-4 h-4" /> Export Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
