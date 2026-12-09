import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { mockPropertyDistribution } from '../../../../mock/analytics/analytics';

const COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#3B82F6'];

export function PropertyDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <Pie
          data={mockPropertyDistribution}
          cx="50%"
          cy="45%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {mockPropertyDistribution.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.2)', backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
          formatter={(value: any) => [`${value}%`, 'Distribution']}
        />
        <Legend wrapperStyle={{ fontSize: '12px' }} verticalAlign="bottom" height={36} />
      </PieChart>
    </ResponsiveContainer>
  );
}
