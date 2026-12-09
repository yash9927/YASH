import { toast } from 'sonner';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Calendar, FileText, Expand, Settings2 } from 'lucide-react';

import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockSavedReports } from '../../mock/reports/mockData';
import { DateRangePicker } from './components/DateRangePicker';
import type { DateRange } from '../../mock/reports/types';

export function ReportDetails() {
  const { reportId } = useParams<{ reportId: string }>();
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState<DateRange>('This Month');
  
  const report = mockSavedReports.find(r => r.id === reportId) || mockSavedReports[0];

  const handleExport = () => toast('');
  const handleShare = () => toast('');
  const handleSchedule = () => toast('');

  if (!report) return null;

  return (
    <ContentContainer>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/reports/saved')}
            className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{report.name}</h1>
            <p className="text-sm text-text-secondary mt-1">{report.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Download className="w-4 h-4" /> Export
          </button>
          <button 
            onClick={handleShare}
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button 
            onClick={handleSchedule}
            className="flex items-center gap-2 px-3 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Calendar className="w-4 h-4" /> Schedule
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
        <div className="flex items-center gap-4">
          <DateRangePicker value={dateRange} onChange={setDateRange} />
          <button className="flex items-center gap-2 px-3 py-2 bg-bg border border-border rounded-lg text-sm text-text-secondary hover:text-text-primary hover:border-border/80 transition-colors">
            <Settings2 className="w-4 h-4" /> Customize
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm mb-10 h-[500px] flex flex-col relative">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button className="p-1.5 bg-bg border border-border rounded hover:bg-surface-hover text-text-secondary">
            <Expand className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center text-text-secondary">
          <FileText className="w-16 h-16 opacity-20 mb-4" />
          <p className="text-sm font-medium text-text-primary mb-1">Visualization Placeholder</p>
          <p className="text-xs">This would render the specific {report.chartType} chart for {report.dataSource}.</p>
        </div>
      </div>

      {/* Mock Data Table for the Report */}
      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50 flex justify-between items-center">
          <h3 className="text-base font-bold text-text-primary">Raw Data</h3>
          <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded">48 Rows</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                {report.columns.map(c => (
                  <th key={c} className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {Array.from({ length: 5 }).map((_, rIdx) => (
                <tr key={rIdx} className="hover:bg-surface-hover/50 transition-colors">
                  {report.columns.map((_, cIdx) => (
                    <td key={cIdx} className="px-6 py-4 text-sm text-text-primary">Value {rIdx + 1}-{cIdx + 1}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </ContentContainer>
  );
}
