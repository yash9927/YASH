import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SalesChartProps {
  data: Record<string, any>[];
}

export function SalesChart({ data }: SalesChartProps) {
  const [metric, setMetric] = useState<'revenue' | 'dealsWon' | 'pipelineValue'>('revenue');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border/50 rounded-lg p-3 shadow-lg">
          <p className="text-xs text-text-secondary mb-1">{label}</p>
          <p className="text-sm font-bold text-primary">
            {metric === 'dealsWon' ? payload[0].value : `₹${payload[0].value.toLocaleString('en-IN')}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-text-primary">Sales Performance</h3>
          <p className="text-xs text-text-secondary">Overview of your primary sales metrics over time.</p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-bg border border-border/50 rounded-lg">
          <button 
            onClick={() => setMetric('revenue')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${metric === 'revenue' ? 'bg-surface shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
          >
            Revenue
          </button>
          <button 
            onClick={() => setMetric('dealsWon')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${metric === 'dealsWon' ? 'bg-surface shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
          >
            Deals
          </button>
          <button 
            onClick={() => setMetric('pipelineValue')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${metric === 'pipelineValue' ? 'bg-surface shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
          >
            Pipeline
          </button>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickFormatter={(val) => metric === 'dealsWon' ? val : `₹${(val / 1000)}k`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey={metric} 
              stroke="var(--color-primary)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorMetric)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
