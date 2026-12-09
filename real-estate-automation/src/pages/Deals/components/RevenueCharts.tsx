import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { mockDealAnalytics } from '../../../mock/deals/dealRelations';

export function RevenueCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      
      {/* Revenue Forecast Chart */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-display font-bold text-text-primary">Revenue Forecast</h3>
          <p className="text-xs text-text-secondary mt-0.5">Actual vs Predicted (in millions)</p>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockDealAnalytics.revenueByMonth} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--color-surface)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                itemStyle={{ color: 'var(--color-text-primary)' }}
              />
              <Line type="monotone" dataKey="revenue" name="Actual Revenue" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-primary)' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#6b7280" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pipeline Value by Stage */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-display font-bold text-text-primary">Pipeline by Stage</h3>
          <p className="text-xs text-text-secondary mt-0.5">Total deal value in each stage</p>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockDealAnalytics.dealsByStage} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--color-surface)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                formatter={(value: any) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)}
              />
              <Bar dataKey="value" name="Value" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
