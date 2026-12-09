import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { mockCPUData } from '../../../../mock/admin/systemHealth';

export function SystemDashboard() {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 bg-bg">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-xl font-display font-bold text-text-primary tracking-tight">System Performance</h2>
          <p className="text-sm text-text-secondary mt-0.5">Real-time metrics for CPU and Network traffic.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* CPU Chart */}
        <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-text-primary mb-4">CPU Usage (24h)</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockCPUData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(139,141,151,0.1)" />
                <XAxis dataKey="time" stroke="#8b8d97" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#8b8d97" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px', color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--brand-purple)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="usage" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Network Chart (Mocked identical data for layout) */}
        <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-text-primary mb-4">Network Traffic</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockCPUData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(139,141,151,0.1)" />
                <XAxis dataKey="time" stroke="#8b8d97" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#8b8d97" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}MB`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px', color: 'var(--text-primary)' }}
                  itemStyle={{ color: '#10B981', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="usage" stroke="#10B981" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#10B981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
