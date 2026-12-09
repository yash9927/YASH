import { motion } from "framer-motion";
import { useAppStore } from "../../store/useAppStore";
import { type Lead } from "../../mock/leads/leads";
import { MoreHorizontal, Search, Filter } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Button } from "../ui/button";

const StatusBadge = ({ status }: { status: Lead['status'] }) => {
  const styles = {
    'New': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Contacted': 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
    'Qualified': 'bg-brand-purple/10 text-brand-purple border-brand-purple/20',
    'Meeting Scheduled': 'bg-brand-magenta/10 text-brand-magenta border-brand-magenta/20',
    'Proposal Sent': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    'Negotiation': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Won': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    'Lost': 'bg-danger/10 text-danger border-danger/20'
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${styles[status]}`}>
      {status}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: Lead['priority'] }) => {
  const styles = {
    'High': 'text-danger bg-danger/10',
    'Urgent': 'text-white bg-danger',
    'Medium': 'text-amber-500 bg-amber-500/10',
    'Low': 'text-text-secondary bg-surface-hover'
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-1.5 h-1.5 rounded-full ${styles[priority].split(' ')[0].replace('text-', 'bg-')}`} />
      <span className="text-xs font-medium text-text-secondary">{priority}</span>
    </div>
  );
};

export function RecentLeadsTable() {
  const allLeads = useAppStore(state => state.leads);
  // Sort by createdDate (newest first) and take top 5
  const recentLeads = [...allLeads].sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()).slice(0, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
      className="bg-surface border border-border/50 rounded-[24px] shadow-soft overflow-hidden flex flex-col"
    >
      <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-display font-semibold text-text-primary">Recent Leads</h2>
          <p className="text-sm text-text-secondary">Manage and track your active pipeline.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="pl-9 pr-4 py-2 bg-bg border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-full sm:w-64"
            />
          </div>
          <Button variant="outline" size="icon" className="shrink-0 h-[38px] w-[38px] rounded-xl border-border/50">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-bg/50 text-text-secondary font-medium">
            <tr>
              <th className="px-6 py-4 font-medium rounded-tl-xl">Lead</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Priority</th>
              <th className="px-6 py-4 font-medium">Source</th>
              <th className="px-6 py-4 font-medium">Last Activity</th>
              <th className="px-6 py-4 font-medium text-right rounded-tr-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {recentLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-bg/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 rounded-full border border-border/50 overflow-hidden bg-surface-hover flex items-center justify-center shrink-0">
                      {lead.avatar ? (
                        <AvatarImage src={lead.avatar} className="w-full h-full object-cover" />
                      ) : (
                        <AvatarFallback className="text-xs font-medium text-text-secondary">
                          {lead.fullName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div>
                      <p className="font-medium text-text-primary">{lead.fullName}</p>
                      <p className="text-xs text-text-secondary">{lead.company}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-6 py-4">
                  <PriorityBadge priority={lead.priority} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-text-secondary">{lead.source}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-text-secondary">{new Date(lead.lastContact).toLocaleDateString()}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border/50 bg-bg/20 flex items-center justify-between text-xs text-text-secondary">
        <span>Showing 1 to 5 of 124 leads</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 rounded-lg text-xs">Previous</Button>
          <Button variant="outline" size="sm" className="h-8 rounded-lg text-xs">Next</Button>
        </div>
      </div>
    </motion.div>
  );
}
