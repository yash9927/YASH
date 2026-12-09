import { toast } from 'sonner';
import { useState } from 'react';
import { Plus, Download, Upload } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockMarketingKpis, mockMarketingTimeSeries, mockLeadSources, mockCampaigns } from '../../mock/marketing/mockData';
import { MarketingKpiCard } from './components/MarketingKpiCard';
import { SalesChart } from '../Reports/components/SalesChart';
import { LeadSourceChart } from '../Reports/components/LeadSourceChart';
import { useNavigate } from 'react-router-dom';

export function MarketingOverview() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('This Month');

  const handleExport = () => toast('');
  const handleImport = () => toast('');

  return (
    <ContentContainer>
      <PageHeader 
        title="Marketing" 
        description="Track campaigns, lead sources and acquisition performance."
        actions={
          <div className="flex gap-2">
            <button 
              onClick={handleImport}
              className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Upload className="w-4 h-4" /> Import Leads
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Download className="w-4 h-4" /> Export
            </button>
            <button 
              onClick={() => navigate('/app/marketing/campaigns/new')}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
            >
              <Plus className="w-4 h-4" /> Create Campaign
            </button>
          </div>
        }
      />

      {/* Global Date Filter */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
        <select 
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
        >
          <option value="7 Days">Last 7 Days</option>
          <option value="30 Days">Last 30 Days</option>
          <option value="90 Days">Last 90 Days</option>
          <option value="This Month">This Month</option>
          <option value="Last Month">Last Month</option>
          <option value="This Quarter">This Quarter</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {mockMarketingKpis.map(kpi => (
          <MarketingKpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
           {/* Re-using the Reports SalesChart but passing marketing time series data */}
          <SalesChart data={mockMarketingTimeSeries} />
        </div>
        <div className="lg:col-span-1">
          <LeadSourceChart data={mockLeadSources as any} />
        </div>
      </div>

      {/* Top Campaigns Table */}
      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50 flex justify-between items-center">
          <h3 className="text-base font-bold text-text-primary">Top Campaigns</h3>
          <button 
            onClick={() => navigate('/app/marketing/campaigns')}
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Campaign</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Channel</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Leads</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Spend</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Revenue</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">ROI</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {mockCampaigns.slice(0, 5).map(cmp => (
                <tr key={cmp.id} className="hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-text-primary">{cmp.name}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{cmp.channel}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">{cmp.leads}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">₹{cmp.spend.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">₹{cmp.revenue.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-sm text-success font-medium">{cmp.roi}%</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      cmp.status === 'Active' ? 'bg-success/10 text-success' :
                      cmp.status === 'Completed' ? 'bg-primary/10 text-primary' :
                      'bg-bg border border-border text-text-secondary'
                    }`}>
                      {cmp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </ContentContainer>
  );
}
