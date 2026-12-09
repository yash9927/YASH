import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiPerformanceSeries } from '../../mock/ai/mockData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, FunnelChart, Funnel, LabelList } from 'recharts';

export function AIPerformance() {
  const [metric, setMetric] = useState<'aiResponseTime' | 'qualificationRate' | 'conversionRate'>('qualificationRate');

  // Simulated Funnel Data
  const funnelData = [
    { name: 'Inbound Leads', value: 8500, fill: '#8b5cf6' },
    { name: 'AI Conversation', value: 7200, fill: '#a78bfa' },
    { name: 'Qualified', value: 4100, fill: '#c4b5fd' },
    { name: 'Appointment', value: 1200, fill: '#ddd6fe' },
    { name: 'Opportunity', value: 850, fill: '#ede9fe' },
    { name: 'Won Deal', value: 240, fill: '#f5f3ff' },
  ];

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Performance" 
        description="Measure how effectively AI is engaging, qualifying and converting leads."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase mb-1">AI Conv. Rate</p>
          <p className="text-2xl font-bold text-success">12.5%</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase mb-1">Human Handoff</p>
          <p className="text-2xl font-bold text-warning">8.2%</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase mb-1">AI Avg Response</p>
          <p className="text-2xl font-bold text-primary">8s</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase mb-1">Human Avg Response</p>
          <p className="text-2xl font-bold text-text-primary">14m</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Main Performance Chart */}
        <div className="lg:col-span-2 bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-text-primary">AI Performance Trends</h3>
            <select 
              value={metric}
              onChange={(e) => setMetric(e.target.value as any)}
              className="bg-bg border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary"
            >
              <option value="qualificationRate">Qualification Rate (%)</option>
              <option value="conversionRate">Conversion Rate (%)</option>
              <option value="aiResponseTime">Response Time (sec)</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAiPerformanceSeries} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} minTickGap={30} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ color: '#6b7280', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey={metric} stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorMetric)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Funnel */}
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-text-primary mb-4">AI Conversion Funnel</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive
                >
                  <LabelList position="right" fill="#6b7280" stroke="none" dataKey="name" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
    </ContentContainer>
  );
}
