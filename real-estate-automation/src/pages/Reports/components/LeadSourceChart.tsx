
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { LeadSourceData } from '../../../mock/reports/types';

interface LeadSourceChartProps {
  data: LeadSourceData[];
}

export function LeadSourceChart({ data }: LeadSourceChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border/50 rounded-lg p-3 shadow-lg flex items-center gap-3">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: payload[0].payload.color }} />
          <div>
            <p className="text-xs text-text-secondary mb-0.5">{payload[0].name}</p>
            <p className="text-sm font-bold text-text-primary">{payload[0].value} Leads</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm h-full">
      <div className="mb-6">
        <h3 className="text-base font-bold text-text-primary">Lead Sources</h3>
        <p className="text-xs text-text-secondary">Distribution of inbound leads.</p>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              nameKey="source"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || 'var(--color-primary)'} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
