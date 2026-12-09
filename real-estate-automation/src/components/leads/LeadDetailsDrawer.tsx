import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, MapPin, Building2, ExternalLink, Calendar } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { type Lead, leadStatuses, pipelineStages, type LeadStatus, type PipelineStage } from "../../mock/leads/leads";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { Button } from "../ui/button";
import { useAppStore } from "../../store/useAppStore";
import { toast } from "sonner";
import { TimelineTab } from "./TimelineTab";
import { NotesTab } from "./NotesTab";
import { TasksTab } from "./TasksTab";
import { FilesTab } from "./FilesTab";
import { useNavigate } from "react-router-dom";

interface LeadDetailsDrawerProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LeadDetailsDrawer({ lead, isOpen, onClose }: LeadDetailsDrawerProps) {
  const navigate = useNavigate();
  const updateLead = useAppStore(state => state.updateLead);
  const deleteLead = useAppStore(state => state.deleteLead);

  const handleDelete = () => {
    if (!lead) return;
    if (confirm("Are you sure you want to delete this lead?")) {
      deleteLead(lead.id);
      toast.success("Lead deleted successfully");
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && lead && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-text-primary/20 backdrop-blur-[2px] z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%", boxShadow: "-20px 0 40px rgba(0,0,0,0)" }}
            animate={{ x: 0, boxShadow: "-20px 0 40px rgba(0,0,0,0.1)" }}
            exit={{ x: "100%", boxShadow: "-20px 0 40px rgba(0,0,0,0)" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full max-w-2xl bg-bg border-l border-border/50 z-[101] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/50 bg-surface">
              <h2 className="text-lg font-display font-semibold text-text-primary">Lead Details</h2>
              <div className="flex items-center gap-2">
                <Button 
                  onClick={() => navigate(`/app/leads/${lead.id}`)}
                  variant="outline" 
                  size="sm" 
                  className="rounded-xl shadow-sm text-xs font-semibold px-4 gap-2 border-brand-purple/20 text-brand-purple hover:bg-brand-purple/5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Full Profile
                </Button>
                <button 
                  onClick={onClose}
                  className="p-1.5 ml-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Profile Section */}
              <div className="p-6 bg-surface border-b border-border/50">
                <div className="flex items-start gap-5 mb-6">
                  <Avatar className="w-20 h-20 rounded-2xl border-2 border-border/50 overflow-hidden bg-surface-hover flex items-center justify-center shrink-0 shadow-sm">
                    <AvatarFallback className="text-2xl font-semibold text-text-secondary">
                      {lead.fullName.split(' ').map(n=>n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight mb-1">
                          {lead.fullName}
                        </h1>
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                          <Building2 className="w-4 h-4" />
                          <span>{lead.company}</span>
                          <ExternalLink className="w-3 h-3 ml-1 text-brand-purple cursor-pointer hover:text-brand-magenta transition-colors" />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-text-secondary mt-2">
                          <select 
                            className="bg-surface border border-border/50 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-brand-purple"
                            value={lead.status}
                            onChange={(e) => updateLead(lead.id, { status: e.target.value as LeadStatus })}
                          >
                            {leadStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                          <select 
                            className="bg-surface border border-border/50 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-brand-purple"
                            value={lead.pipelineStage}
                            onChange={(e) => updateLead(lead.id, { pipelineStage: e.target.value as PipelineStage })}
                          >
                            {pipelineStages.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <div className="text-xs text-text-secondary uppercase tracking-wider font-semibold mb-1">Lead Score</div>
                        <div className="text-2xl font-display font-bold text-emerald-500">{lead.leadScore}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border/50">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Email</p>
                      <p className="text-sm font-medium text-text-primary truncate">{lead.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border/50">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Phone</p>
                      <p className="text-sm font-medium text-text-primary truncate">{lead.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border/50 md:col-span-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Location</p>
                      <p className="text-sm font-medium text-text-primary truncate">{lead.city}, {lead.country}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {lead.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-surface-hover border border-border/50 text-xs font-medium text-text-secondary">
                      {tag}
                    </span>
                  ))}
                  <button className="px-2.5 py-1 rounded-md border border-dashed border-border text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors">
                    + Add Tag
                  </button>
                </div>
              </div>

              {/* Tabs Section */}
              <Tabs.Root defaultValue="timeline" className="flex flex-col w-full px-6 py-2">
                <Tabs.List className="flex gap-6 border-b border-border/50 mb-4 sticky top-0 bg-bg z-10 pt-2 overflow-x-auto hide-scrollbar whitespace-nowrap">
                  {[
                    { id: 'timeline', label: 'Timeline' },
                    { id: 'notes', label: 'Notes' },
                    { id: 'tasks', label: 'Tasks' },
                    { id: 'meetings', label: 'Meetings' },
                    { id: 'files', label: 'Files' },
                  ].map(tab => (
                    <Tabs.Trigger
                      key={tab.id}
                      value={tab.id}
                      className="pb-3 text-sm font-medium text-text-secondary hover:text-text-primary data-[state=active]:text-brand-purple data-[state=active]:border-b-2 data-[state=active]:border-brand-purple transition-colors relative"
                    >
                      {tab.label}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>

                <Tabs.Content value="timeline" className="focus:outline-none">
                  <TimelineTab leadId={lead.id} />
                </Tabs.Content>
                <Tabs.Content value="notes" className="focus:outline-none">
                  <NotesTab leadId={lead.id} />
                </Tabs.Content>
                <Tabs.Content value="tasks" className="focus:outline-none">
                  <TasksTab leadId={lead.id} />
                </Tabs.Content>
                <Tabs.Content value="meetings" className="focus:outline-none">
                  <div className="py-12 text-center text-text-secondary flex flex-col items-center">
                    <Calendar className="w-12 h-12 text-border mb-4" />
                    <p className="text-sm font-medium">No upcoming meetings</p>
                    <Button variant="outline" size="sm" className="mt-4 rounded-lg">Schedule Meeting</Button>
                  </div>
                </Tabs.Content>
                <Tabs.Content value="files" className="focus:outline-none">
                  {/* Reuse the same documents tab from Phase 3 */}
                  <FilesTab leadId={lead.id} />
                </Tabs.Content>
              </Tabs.Root>

            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-border/50 bg-surface flex items-center justify-between gap-3">
              <Button variant="outline" className="flex-1 rounded-xl text-danger border-danger/20 hover:bg-danger/10 hover:text-danger" onClick={handleDelete}>Delete Lead</Button>
              <Button className="flex-1 rounded-xl shadow-md">Send Email</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
