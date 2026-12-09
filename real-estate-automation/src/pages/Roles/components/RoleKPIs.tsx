import { Shield, Users, Lock, Unlock, Settings, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';

export function RoleKPIs() {
  const cards = [
    { label: 'Total Roles', value: '14', icon: <Shield className="w-5 h-5" />, color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
    { label: 'Users Assigned', value: '142', icon: <Users className="w-5 h-5" />, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Custom Roles', value: '5', icon: <Settings className="w-5 h-5" />, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Administrators', value: '3', icon: <KeyRound className="w-5 h-5" />, color: 'text-danger', bg: 'bg-danger/10' },
    { label: 'Permission Groups', value: '8', icon: <Lock className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Inactive Roles', value: '2', icon: <Unlock className="w-5 h-5" />, color: 'text-gray-500', bg: 'bg-gray-500/10' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6 flex-none">
      {cards.map((card, i) => (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          key={i} 
          className="bg-surface border border-border/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group overflow-hidden relative"
        >
          <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full blur-2xl ${card.bg} group-hover:scale-150 transition-transform duration-500`} />
          <div className="relative z-10 flex flex-col h-full justify-between gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.bg} ${card.color}`}>
              {card.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">{card.label}</p>
              <h3 className="text-xl font-display font-bold text-text-primary tracking-tight">{card.value}</h3>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
