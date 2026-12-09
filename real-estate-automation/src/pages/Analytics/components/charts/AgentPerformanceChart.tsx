import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { mockAgentPerformance } from '../../../../mock/analytics/analytics';

export function AgentPerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={mockAgentPerformance} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(139, 141, 151, 0.1)" />
        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8b8d97' }} />
        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8b8d97', fontWeight: 'bold' }} width={100} />
        <Tooltip 
          cursor={{ fill: 'rgba(139, 92, 246, 0.05)' }}
          contentStyle={{ borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.2)', backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
        />
        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
        <Bar dataKey="closed" name="Closed Deals" stackId="a" fill="#8B5CF6" radius={[0, 0, 0, 0]} />
        <Bar dataKey="active" name="Active Deals" stackId="a" fill="#C4B5FD" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
