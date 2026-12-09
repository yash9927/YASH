import { toast } from 'sonner';
import { useState } from 'react';
import { Download, Calendar as CalendarIcon, Sparkles, Plus } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { DateRangePicker } from './components/DateRangePicker';
import { ReportKpiCard } from './components/ReportKpiCard';
import { SalesChart } from './components/SalesChart';
import { LeadSourceChart } from './components/LeadSourceChart';
import { mockKpis, mockSalesData, mockLeadSources, mockInsights } from '../../mock/reports/mockData';
import type { DateRange } from '../../mock/reports/types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function ReportsDashboard() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState<DateRange>('This Month');
  const [insights, setInsights] = useState(mockInsights);

  const handleExport = () => {
    toast('');
  };

  const handleDismissInsight = (id: string) => {
    setInsights(prev => prev.filter(i => i.id !== id));
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Reports & Analytics" 
        description="Understand your sales performance, leads, properties and team activity."
        actions={
          <div className="flex gap-2">
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <button 
              onClick={() => navigate('/app/reports/new')}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Report
            </button>
          </div>
        }
      />

      {/* Global Controls */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
        <div className="flex items-center gap-4">
          <DateRangePicker value={dateRange} onChange={setDateRange} />
          {/* In a real app, changing this would fetch new mock data */}
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <CalendarIcon className="w-4 h-4" />
          <span>Last Updated: Today at 9:00 AM</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {mockKpis.map(kpi => (
          <ReportKpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <SalesChart data={mockSalesData} />
        </div>
        <div className="lg:col-span-1">
          <LeadSourceChart data={mockLeadSources} />
        </div>
      </div>

      {/* AI Insights */}
      {insights.length > 0 && (
        <div className="bg-[linear-gradient(to_right,var(--color-primary)_0%,transparent_100%)] p-[1px] rounded-xl mb-10">
          <div className="bg-surface rounded-xl p-6 h-full w-full">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-base font-bold text-text-primary">AI Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AnimatePresence>
                {insights.map((insight) => (
                  <motion.div 
                    key={insight.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn(
                      "relative p-4 rounded-lg border",
                      insight.severity === 'success' ? "bg-success/5 border-success/20" :
                      insight.severity === 'warning' ? "bg-warning/5 border-warning/20" :
                      insight.severity === 'danger' ? "bg-danger/5 border-danger/20" :
                      "bg-bg border-border/50"
                    )}
                  >
                    <button 
                      onClick={() => handleDismissInsight(insight.id)}
                      className="absolute top-2 right-2 text-text-secondary hover:text-text-primary text-xs"
                    >
                      Dismiss
                    </button>
                    <h4 className="text-sm font-bold text-text-primary pr-12">{insight.title}</h4>
                    <p className="text-xs text-text-secondary mt-1">{insight.description}</p>
                    {(insight.metric || insight.actionText) && (
                      <div className="mt-3 flex items-center justify-between pt-3 border-t border-border/50">
                        {insight.metric && <span className="text-sm font-bold text-text-primary">{insight.metric}</span>}
                        {insight.actionText && <button className="text-xs font-medium text-primary hover:underline">{insight.actionText}</button>}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

    </ContentContainer>
  );
}
