import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import { mockFunnelData } from '../../../../mock/analytics/analytics';

export function SalesFunnelChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={mockFunnelData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(139, 141, 151, 0.1)" />
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="stage" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8b8d97', fontWeight: 'bold' }} width={100} />
        <Tooltip 
          cursor={{ fill: 'rgba(139, 92, 246, 0.05)' }}
          contentStyle={{ borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.2)', backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={32}>
          {mockFunnelData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
