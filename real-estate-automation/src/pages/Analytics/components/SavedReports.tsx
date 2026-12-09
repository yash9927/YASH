import { useAnalytics } from '../hooks/useAnalytics';
import { Download, FileText, Grid, Calendar } from 'lucide-react';
import dayjs from 'dayjs';

export function SavedReports({ hook }: { hook: ReturnType<typeof useAnalytics> }) {
  
  const getIcon = (type: string) => {
    switch(type) {
      case 'PDF': return <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center"><FileText className="w-4 h-4" /></div>;
      case 'Excel': return <div className="w-8 h-8 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center"><Calendar className="w-4 h-4" /></div>;
      case 'Dashboard': return <div className="w-8 h-8 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center"><Grid className="w-4 h-4" /></div>;
      default: return <div className="w-8 h-8 rounded-lg bg-gray-500/10 text-gray-500 flex items-center justify-center"><FileText className="w-4 h-4" /></div>;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Ready': return 'bg-success/10 text-success border-success/20';
      case 'Processing': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Scheduled': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-surface border-border/50 text-text-secondary';
    }
  };

  return (
    <div className="bg-surface border border-border/50 rounded-2xl shadow-sm overflow-hidden mb-8">
      <div className="p-5 border-b border-border/50 flex justify-between items-center">
        <h2 className="text-lg font-bold text-text-primary">Recent Reports & Exports</h2>
        <button className="text-sm font-bold text-brand-purple hover:underline">View All</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="bg-bg/50">
            <tr className="border-b border-border/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Report Name</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Created By</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.reports.map(report => (
              <tr key={report.id} className="hover:bg-surface-hover transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {getIcon(report.type)}
                    <div>
                      <p className="text-sm font-semibold text-text-primary group-hover:text-brand-purple transition-colors">{report.name}</p>
                      <p className="text-[10px] text-text-secondary mt-0.5 uppercase tracking-wider">{report.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-text-primary">
                  {report.createdBy}
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">
                  {dayjs(report.date).format('MMM D, YYYY h:mm A')}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(report.status)}`}>
                    {report.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {report.status === 'Ready' && (
                    <button className="p-2 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
