import { Mail, Phone, MoreHorizontal, Activity, Target } from 'lucide-react';
import { useTeam } from '../../hooks/useTeam';
import { motion } from 'framer-motion';

export function TeamGrid({ hook }: { hook: ReturnType<typeof useTeam> }) {

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': return 'bg-success';
      case 'In Meeting': return 'bg-amber-500';
      case 'On Leave': return 'bg-danger';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6">
      {hook.employees.map((emp, i) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          key={emp.id}
          onClick={() => hook.setSelectedEmployeeId(emp.id)}
          className="bg-surface border border-border/50 rounded-3xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand-purple/30 transition-all group cursor-pointer relative overflow-hidden"
        >
          {/* Top Actions */}
          <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-bold tracking-wider uppercase text-text-secondary bg-bg px-2 py-1 rounded-md border border-border/50">
              {emp.department}
            </span>
            <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Avatar & Name */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-3">
              <img src={emp.avatar} alt={emp.name} className="w-20 h-20 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform duration-500" />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-surface ${getStatusColor(emp.status)}`} />
            </div>
            <h3 className="text-base font-bold text-text-primary group-hover:text-brand-purple transition-colors">{emp.name}</h3>
            <p className="text-xs text-text-secondary mt-1">{emp.designation}</p>
          </div>

          {/* Performance Bar */}
          <div className="mb-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Performance</span>
              <span className="text-xs font-bold text-text-primary">{emp.performanceScore}%</span>
            </div>
            <div className="w-full h-1.5 bg-bg rounded-full overflow-hidden">
              <div className="h-full bg-brand-purple rounded-full" style={{ width: `${emp.performanceScore}%` }} />
            </div>
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            <div className="bg-bg border border-border/50 rounded-xl p-2.5 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-brand-purple" />
              <div>
                <p className="text-xs font-bold text-text-primary leading-none">{emp.assignedLeads}</p>
                <p className="text-[9px] text-text-secondary uppercase tracking-wider mt-0.5">Leads</p>
              </div>
            </div>
            <div className="bg-bg border border-border/50 rounded-xl p-2.5 flex items-center gap-2">
              <Target className="w-3.5 h-3.5 text-success" />
              <div>
                <p className="text-xs font-bold text-text-primary leading-none">{emp.assignedDeals}</p>
                <p className="text-[9px] text-text-secondary uppercase tracking-wider mt-0.5">Deals</p>
              </div>
            </div>
          </div>

          {/* Contact Buttons */}
          <div className="flex gap-2">
            <button className="flex-1 bg-brand-purple/10 text-brand-purple hover:bg-brand-purple hover:text-white transition-colors rounded-xl py-2 flex items-center justify-center gap-2 text-xs font-bold">
              <Mail className="w-3.5 h-3.5" /> Email
            </button>
            <button className="flex-1 bg-surface-hover text-text-primary hover:bg-bg border border-border/50 transition-colors rounded-xl py-2 flex items-center justify-center gap-2 text-xs font-bold">
              <Phone className="w-3.5 h-3.5" /> Call
            </button>
          </div>

        </motion.div>
      ))}
    </div>
  );
}
