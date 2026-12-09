import { X, Mail, Phone, Calendar, Briefcase, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTeam } from '../hooks/useTeam';
import { useEmployee } from '../hooks/useEmployee';
import dayjs from 'dayjs';

export function EmployeeDrawer({ hook }: { hook: ReturnType<typeof useTeam> }) {
  const { employee } = useEmployee(hook.selectedEmployeeId);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Online': return 'bg-success';
      case 'In Meeting': return 'bg-amber-500';
      case 'On Leave': return 'bg-danger';
      default: return 'bg-gray-500';
    }
  };

  return (
    <AnimatePresence>
      {hook.selectedEmployeeId && employee && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => hook.setSelectedEmployeeId(null)}
          />
          <motion.div 
            initial={{ x: '100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full max-w-md bg-surface border-l border-border/50 shadow-2xl z-50 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-bg/50">
              <h2 className="text-lg font-display font-bold text-text-primary">Employee Profile</h2>
              <button 
                onClick={() => hook.setSelectedEmployeeId(null)}
                className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
              
              {/* Profile Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="relative mb-4">
                  <img src={employee.avatar} alt={employee.name} className="w-24 h-24 rounded-2xl object-cover shadow-sm border-2 border-border/50" />
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-surface ${getStatusColor(employee.status)}`} />
                </div>
                <h3 className="text-xl font-bold text-text-primary">{employee.name}</h3>
                <p className="text-sm text-text-secondary mt-1">{employee.designation}</p>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-brand-purple bg-brand-purple/10 px-2 py-1 rounded-md">
                    {employee.department}
                  </span>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-text-secondary bg-bg px-2 py-1 rounded-md border border-border/50">
                    {employee.role}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-8">
                <button className="flex-1 bg-brand-purple text-white hover:bg-brand-purple/90 transition-colors rounded-xl py-2.5 flex items-center justify-center gap-2 text-sm font-bold shadow-sm">
                  <Mail className="w-4 h-4" /> Message
                </button>
                <button className="flex-1 bg-surface-hover text-text-primary hover:bg-bg border border-border/50 transition-colors rounded-xl py-2.5 flex items-center justify-center gap-2 text-sm font-bold shadow-sm">
                  <Phone className="w-4 h-4" /> Call
                </button>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Contact Details</h4>
                <div className="flex items-center gap-3 text-sm text-text-primary">
                  <div className="w-8 h-8 rounded-lg bg-bg border border-border/50 flex items-center justify-center text-text-secondary"><Mail className="w-4 h-4" /></div>
                  {employee.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-text-primary">
                  <div className="w-8 h-8 rounded-lg bg-bg border border-border/50 flex items-center justify-center text-text-secondary"><Phone className="w-4 h-4" /></div>
                  {employee.phone}
                </div>
                <div className="flex items-center gap-3 text-sm text-text-primary">
                  <div className="w-8 h-8 rounded-lg bg-bg border border-border/50 flex items-center justify-center text-text-secondary"><Calendar className="w-4 h-4" /></div>
                  Joined {dayjs(employee.joiningDate).format('MMMM D, YYYY')}
                </div>
                {employee.manager && (
                  <div className="flex items-center gap-3 text-sm text-text-primary">
                    <div className="w-8 h-8 rounded-lg bg-bg border border-border/50 flex items-center justify-center text-text-secondary"><Briefcase className="w-4 h-4" /></div>
                    Reports to <span className="font-bold text-brand-purple ml-1">{employee.manager}</span>
                  </div>
                )}
              </div>

              {/* Performance */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 flex items-center justify-between">
                  Performance Score
                  <span className="text-success text-sm font-bold">{employee.performanceScore}%</span>
                </h4>
                <div className="w-full h-2 bg-bg rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-success rounded-full" style={{ width: `${employee.performanceScore}%` }} />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-bg border border-border/50 rounded-xl p-3 flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-brand-purple" />
                    <div>
                      <p className="text-sm font-bold text-text-primary leading-none">{employee.assignedDeals}</p>
                      <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-1">Deals Won</p>
                    </div>
                  </div>
                  <div className="bg-bg border border-border/50 rounded-xl p-3 flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-amber-500" />
                    <div>
                      <p className="text-sm font-bold text-text-primary leading-none">{employee.assignedTasks}</p>
                      <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-1">Tasks Done</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
