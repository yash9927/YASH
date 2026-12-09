import { motion } from "framer-motion";
import { Users, UserPlus, Target, TrendingUp, Clock, DollarSign } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

export function LeadsStatistics() {
  const leads = useAppStore(state => state.leads);

  const totalLeads = leads.length;
  
  const today = new Date().toDateString();
  const newToday = leads.filter(l => new Date(l.createdDate).toDateString() === today).length;
  
  const qualified = leads.filter(l => l.status === 'Qualified').length;
  const lost = leads.filter(l => l.status === 'Lost').length;
  
  const won = leads.filter(l => l.status === 'Won').length;
  const conversionRate = totalLeads > 0 ? ((won / totalLeads) * 100).toFixed(1) : "0.0";

  const stats = [
    { title: "Total Leads", value: totalLeads.toString(), trend: "+12.5%", isPositive: true, icon: <Users className="w-5 h-5 text-blue-500" />, bg: "bg-blue-500/10" },
    { title: "New Today", value: newToday.toString(), trend: "+5.2%", isPositive: true, icon: <UserPlus className="w-5 h-5 text-emerald-500" />, bg: "bg-emerald-500/10" },
    { title: "Qualified", value: qualified.toString(), trend: "+2.4%", isPositive: true, icon: <Target className="w-5 h-5 text-brand-purple" />, bg: "bg-brand-purple/10" },
    { title: "Lost", value: lost.toString(), trend: "-1.2%", isPositive: false, icon: <TrendingUp className="w-5 h-5 text-danger rotate-180" />, bg: "bg-danger/10" },
    { title: "Conversion", value: `${conversionRate}%`, trend: "+0.8%", isPositive: true, icon: <DollarSign className="w-5 h-5 text-amber-500" />, bg: "bg-amber-500/10" },
    { title: "Avg. Response", value: "4m 12s", trend: "-15s", isPositive: true, icon: <Clock className="w-5 h-5 text-text-secondary" />, bg: "bg-surface-hover" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 + (i * 0.05) }}
          className="bg-surface border border-border/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${stat.bg}`}>
              {stat.icon}
            </div>
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">{stat.title}</span>
          </div>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-display font-semibold text-text-primary tracking-tight">{stat.value}</h3>
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${stat.isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
              {stat.trend}
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
