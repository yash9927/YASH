import { motion } from "framer-motion";
import { mockDashboardData } from "../../mock/dashboard/dashboard";

export function WelcomeBanner() {
  const { user, summary } = mockDashboardData;
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative rounded-[24px] overflow-hidden bg-surface p-8 shadow-sm border border-border/50"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-brand-magenta/5 to-transparent pointer-events-none" />
      <div 
        className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" 
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-text-secondary tracking-wide uppercase mb-1">
            {date}
          </p>
          <h1 className="text-3xl font-display font-semibold text-text-primary mb-2 tracking-tight">
            Good Morning, {user.firstName}
          </h1>
          <p className="text-text-secondary">
            Here is what's happening with your leads today.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-bg/50 backdrop-blur-md rounded-2xl p-4 border border-border/50 shadow-sm flex flex-col items-center min-w-[100px]">
            <span className="text-2xl font-display font-bold text-primary">{summary.newLeads}</span>
            <span className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">New Leads</span>
          </div>
          <div className="bg-bg/50 backdrop-blur-md rounded-2xl p-4 border border-border/50 shadow-sm flex flex-col items-center min-w-[100px]">
            <span className="text-2xl font-display font-bold text-text-primary">{summary.meetings}</span>
            <span className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">Meetings</span>
          </div>
          <div className="bg-bg/50 backdrop-blur-md rounded-2xl p-4 border border-border/50 shadow-sm flex flex-col items-center min-w-[100px]">
            <span className="text-2xl font-display font-bold text-text-primary">{summary.followUps}</span>
            <span className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">Follow Ups</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
