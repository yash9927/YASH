import { motion } from "framer-motion";
import { UserPlus, Calendar, Upload, CheckSquare, Bot, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function QuickActions() {
  const navigate = useNavigate();
  
  const actions = [
    { icon: <UserPlus className="w-5 h-5" />, label: "Add Lead", color: "text-blue-500", bg: "bg-blue-500/10", route: "/app/leads" },
    { icon: <Calendar className="w-5 h-5" />, label: "Schedule", color: "text-brand-purple", bg: "bg-brand-purple/10", route: "/app/calendar" },
    { icon: <Upload className="w-5 h-5" />, label: "Import", color: "text-amber-500", bg: "bg-amber-500/10", route: "/app/integrations" },
    { icon: <CheckSquare className="w-5 h-5" />, label: "Task", color: "text-emerald-500", bg: "bg-emerald-500/10", route: "/app/tasks" },
    { icon: <Bot className="w-5 h-5" />, label: "AI Follow-up", color: "text-brand-magenta", bg: "bg-brand-magenta/10", route: "/app/ai" },
    { icon: <Clock className="w-5 h-5" />, label: "View Calendar", color: "text-text-secondary", bg: "bg-surface-hover", route: "/app/calendar" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {actions.map((action, _i) => (
        <motion.button
          key={action.label}
          onClick={() => navigate(action.route)}
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex flex-col items-center justify-center p-4 rounded-[20px] bg-surface border border-border/50 shadow-soft hover:shadow-md transition-shadow group"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-colors ${action.bg} ${action.color}`}>
            {action.icon}
          </div>
          <span className="text-[13px] font-medium text-text-primary group-hover:text-primary transition-colors">
            {action.label}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}
