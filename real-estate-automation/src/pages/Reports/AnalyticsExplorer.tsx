import { useState } from 'react';
import { Settings2, BarChart2, PieChart as PieChartIcon, LineChart as LineChartIcon, Activity } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import type { Dimension, ChartType } from '../../mock/reports/types';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { mockSalesData } from '../../mock/reports/mockData';

export function AnalyticsExplorer() {
  const [dimension, setDimension] = useState<Dimension>('Leads');
  const [metric, setMetric] = useState('Count');
  const [groupBy, setGroupBy] = useState('Date');
  const [chartType, setChartType] = useState<ChartType>('Bar');
  const [isProcessing, setIsProcessing] = useState(false);

  // In a real application, changing these filters would fetch or recalculate data.
  // Here we simulate the processing time for realism.
  const handleFilterChange = (setter: any, value: any) => {
    setter(value);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 600);
  };

  const renderChart = () => {
    if (isProcessing) {
      return (
        <div className="h-full flex items-center justify-center">
          <Activity className="w-8 h-8 text-primary animate-pulse" />
        </div>
      );
    }

    // A generic rendering of the mock dataset based on chosen chart type
    switch (chartType) {
      case 'Line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockSalesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'Bar':
      default:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockSalesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="revenue" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Analytics Explorer" 
        description="Explore CRM performance across different dimensions interactively."
      />

      <div className="flex flex-col lg:flex-row gap-6 h-[600px] mb-10">
        
        {/* Controls Panel */}
        <div className="w-full lg:w-80 flex flex-col gap-6 bg-surface border border-border/50 rounded-xl p-5 shadow-sm overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-2 pb-4 border-b border-border/50">
            <Settings2 className="w-5 h-5 text-text-primary" />
            <h3 className="font-bold text-text-primary">Configuration</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2">Dimension</label>
            <select 
              value={dimension}
              onChange={(e) => handleFilterChange(setDimension, e.target.value)}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
            >
              <option value="Leads">Leads</option>
              <option value="Deals">Deals</option>
              <option value="Revenue">Revenue</option>
              <option value="Properties">Properties</option>
              <option value="Activities">Activities</option>
              <option value="Team">Team Performance</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2">Metric</label>
            <select 
              value={metric}
              onChange={(e) => handleFilterChange(setMetric, e.target.value)}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
            >
              {dimension === 'Leads' ? (
                <>
                  <option value="Count">Lead Count</option>
                  <option value="Conversion Rate">Conversion Rate</option>
                  <option value="Response Time">Response Time</option>
                </>
              ) : dimension === 'Deals' ? (
                <>
                  <option value="Count">Deal Count</option>
                  <option value="Value">Deal Value</option>
                  <option value="Win Rate">Win Rate</option>
                </>
              ) : (
                <option value="Total">Total Value</option>
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2">Group By</label>
            <select 
              value={groupBy}
              onChange={(e) => handleFilterChange(setGroupBy, e.target.value)}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
            >
              <option value="Date">Date</option>
              <option value="Agent">Agent</option>
              <option value="Source">Source</option>
              <option value="Status">Status</option>
              <option value="Location">Location</option>
            </select>
          </div>

          <div className="pt-4 border-t border-border/50">
            <label className="block text-xs font-semibold text-text-secondary mb-3">Chart Type</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => handleFilterChange(setChartType, 'Bar')}
                className={`flex items-center justify-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-colors ${chartType === 'Bar' ? 'bg-primary/10 border-primary text-primary' : 'bg-bg border-border text-text-secondary hover:border-border/80'}`}
              >
                <BarChart2 className="w-4 h-4" /> Bar
              </button>
              <button 
                onClick={() => handleFilterChange(setChartType, 'Line')}
                className={`flex items-center justify-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-colors ${chartType === 'Line' ? 'bg-primary/10 border-primary text-primary' : 'bg-bg border-border text-text-secondary hover:border-border/80'}`}
              >
                <LineChartIcon className="w-4 h-4" /> Line
              </button>
              <button 
                onClick={() => handleFilterChange(setChartType, 'Pie')}
                className={`flex items-center justify-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-colors ${chartType === 'Pie' ? 'bg-primary/10 border-primary text-primary' : 'bg-bg border-border text-text-secondary hover:border-border/80'}`}
              >
                <PieChartIcon className="w-4 h-4" /> Pie
              </button>
            </div>
          </div>
        </div>

        {/* Visualization Panel */}
        <div className="flex-1 bg-surface border border-border/50 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-text-primary">{dimension} by {groupBy}</h3>
            <p className="text-sm text-text-secondary">Showing {metric} • Last 30 Days</p>
          </div>
          <div className="flex-1 w-full relative">
             {renderChart()}
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
