import { motion } from "framer-motion";
import { mockDashboardData } from "../../mock/dashboard/dashboard";
import { useAppStore } from "../../store/useAppStore";
import { TrendingUp, TrendingDown, Users, Target, Calendar, DollarSign, Percent, Clock } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

function MiniSparkline({ data, isPositive }: { data: number[], isPositive: boolean }) {
  const chartData = data.map((v, i) => ({ value: v, index: i }));
  const color = isPositive ? "#10b981" : "#ef4444";
  
  return (
    <div className="h-10 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function KPICards() {
  const { kpis } = mockDashboardData;
  const leads = useAppStore(state => state.leads);
  const deals = useAppStore(state => state.deals);
  const tasks = useAppStore(state => state.tasks);
  
  const realNewLeadsCount = leads.filter(l => l.status === 'New').length;
  const realQualifiedLeadsCount = leads.filter(l => l.status === 'Qualified').length;
  const realAppointmentsCount = tasks.filter(t => t.category === 'Meetings').length;
  
  const realRevenue = deals.filter(d => d.stage === 'Won').reduce((sum, deal) => sum + (deal.expectedRevenue || 0), 0);
  
  const wonLeadsCount = leads.filter(l => l.status === 'Won').length;
  const realConversionRate = leads.length > 0 ? ((wonLeadsCount / leads.length) * 100).toFixed(1) : "0.0";
  
  // Format revenue visually
  const formattedRevenue = `$${(realRevenue / 1000).toFixed(0)}k`;
  
  const cards = [
    { title: "New Leads", data: { ...kpis.newLeads, value: realNewLeadsCount.toString() }, icon: <Users className="w-5 h-5 text-blue-500" /> },
    { title: "Qualified Leads", data: { ...kpis.qualifiedLeads, value: realQualifiedLeadsCount.toString() }, icon: <Target className="w-5 h-5 text-brand-purple" /> },
    { title: "Appointments", data: { ...kpis.appointments, value: realAppointmentsCount.toString() }, icon: <Calendar className="w-5 h-5 text-amber-500" /> },
    { title: "Revenue", data: { ...kpis.revenue, value: formattedRevenue }, icon: <DollarSign className="w-5 h-5 text-emerald-500" /> },
    { title: "Conversion Rate", data: { ...kpis.conversionRate, value: `${realConversionRate}%` }, icon: <Percent className="w-5 h-5 text-brand-magenta" /> },
    { title: "Response Time", data: kpis.responseTime, icon: <Clock className="w-5 h-5 text-text-secondary" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 + (i * 0.05), ease: "easeOut" }}
          className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft hover:shadow-md transition-all relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-bg border border-border/50 flex items-center justify-center shadow-sm">
                {card.icon}
              </div>
              <span className="text-sm font-medium text-text-secondary">{card.title}</span>
            </div>
            <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${card.data.isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
              {card.data.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{Math.abs(card.data.trend)}%</span>
            </div>
          </div>
          
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-display font-semibold text-text-primary tracking-tight">
              {card.data.value}
            </h3>
            <div className="opacity-60 group-hover:opacity-100 transition-opacity">
              <MiniSparkline data={card.data.sparkline} isPositive={card.data.isPositive} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
