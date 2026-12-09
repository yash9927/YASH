import { motion } from "framer-motion";

import { useAppStore } from "../../store/useAppStore";

export function Pipeline() {
  const leads = useAppStore(state => state.leads);
  
  const getCount = (status: string) => leads.filter(l => l.status === status).length;
  const stages = [
    { name: "New", count: getCount("New"), color: "bg-blue-500" },
    { name: "Contacted", count: getCount("Contacted"), color: "bg-indigo-500" },
    { name: "Qualified", count: getCount("Qualified"), color: "bg-brand-purple" },
    { name: "Meeting Scheduled", count: getCount("Meeting Scheduled"), color: "bg-brand-magenta" },
    { name: "Negotiation", count: getCount("Negotiation"), color: "bg-amber-500" },
    { name: "Won", count: getCount("Won"), color: "bg-emerald-500" },
    { name: "Lost", count: getCount("Lost"), color: "bg-danger" }
  ];

  const total = stages.reduce((acc, stage) => acc + stage.count, 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
      className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-soft"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-display font-semibold text-text-primary">Sales Pipeline</h2>
        <span className="text-sm text-text-secondary bg-bg px-3 py-1 rounded-full border border-border/50 shadow-sm font-medium">
          {total} Active Leads
        </span>
      </div>

      <div className="relative pt-8 pb-4">
        {/* Connecting Line */}
        <div className="absolute top-10 left-0 w-full h-1 bg-border/50 rounded-full -z-10" />

        <div className="flex justify-between relative z-10">
          {stages.map((stage, _i) => {
            const percentage = total > 0 ? Math.round((stage.count / total) * 100) : 0;
            return (
              <div key={stage.name} className="flex flex-col items-center group cursor-pointer">
                <motion.div 
                  whileHover={{ scale: 1.2 }}
                  className={`w-6 h-6 rounded-full border-4 border-surface shadow-sm ${stage.color} relative transition-shadow group-hover:shadow-md`}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-text-primary text-bg text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap shadow-md pointer-events-none z-50">
                    {percentage}%
                    {/* Tooltip triangle */}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-text-primary rotate-45" />
                  </div>
                </motion.div>
                <div className="mt-3 text-center">
                  <p className="text-xs font-semibold text-text-primary mb-0.5">{stage.count}</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider max-w-[60px] text-balance leading-tight">{stage.name}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
