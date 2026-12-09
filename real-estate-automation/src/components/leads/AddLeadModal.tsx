import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useAppStore } from "../../store/useAppStore";
import { type Lead, type LeadStatus, type LeadPriority, type PipelineStage } from "../../mock/leads/leads";
import { toast } from "sonner";

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddLeadModal({ isOpen, onClose }: AddLeadModalProps) {
  const [step, setStep] = useState(1);
  const addLead = useAppStore(state => state.addLead);

  // Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [industry, setIndustry] = useState('');
  const [dealValue, setDealValue] = useState('');
  const [status, setStatus] = useState<LeadStatus>('New');
  const [priority, setPriority] = useState<LeadPriority>('Medium');
  const [notes, setNotes] = useState('');

  const resetForm = () => {
    setFirstName(''); setLastName(''); setEmail(''); setPhone('');
    setCompany(''); setJobTitle(''); setIndustry(''); setDealValue('');
    setStatus('New'); setPriority('Medium'); setNotes('');
    setStep(1);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-text-primary/20 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-bg border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between p-6 border-b border-border/50 bg-surface shrink-0">
              <h2 className="text-xl font-display font-semibold text-text-primary">Add New Lead</h2>
              <button onClick={handleClose} className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-surface-hover transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between px-10 py-6 border-b border-border/50 bg-bg shrink-0">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    step >= s ? 'bg-brand-purple text-bg' : 'bg-surface-hover text-text-secondary border border-border/50'
                  }`}>
                    {step > s ? <Check className="w-4 h-4" /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-24 md:w-32 h-1 mx-2 rounded-full transition-colors ${
                      step > s ? 'bg-brand-purple' : 'bg-border/50'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-medium text-text-primary mb-4">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">First Name</label>
                        <Input placeholder="John" className="bg-surface border-border/50" value={firstName} onChange={e => setFirstName(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Last Name</label>
                        <Input placeholder="Doe" className="bg-surface border-border/50" value={lastName} onChange={e => setLastName(e.target.value)} />
                      </div>
                      <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-semibold text-text-secondary">Email Address</label>
                        <Input type="email" placeholder="john.doe@example.com" className="bg-surface border-border/50" value={email} onChange={e => setEmail(e.target.value)} />
                      </div>
                      <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-semibold text-text-secondary">Phone Number</label>
                        <Input type="tel" placeholder="+1 (555) 000-0000" className="bg-surface border-border/50" value={phone} onChange={e => setPhone(e.target.value)} />
                      </div>
                    </div>
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-medium text-text-primary mb-4">Company Details</h3>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-text-secondary">Company Name</label>
                      <Input placeholder="Acme Corp" className="bg-surface border-border/50" value={company} onChange={e => setCompany(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-text-secondary">Job Title</label>
                      <Input placeholder="CEO" className="bg-surface border-border/50" value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Industry</label>
                        <Input placeholder="Software" className="bg-surface border-border/50" value={industry} onChange={e => setIndustry(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Deal Value ($)</label>
                        <Input type="number" placeholder="50000" className="bg-surface border-border/50" value={dealValue} onChange={e => setDealValue(e.target.value)} />
                      </div>
                    </div>
                  </motion.div>
                )}
                {step === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-medium text-text-primary mb-4">Lead Status</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Status</label>
                        <select className="w-full h-11 px-3 rounded-xl bg-surface border border-border/50 text-sm focus:outline-none focus:border-brand-purple" value={status} onChange={e => setStatus(e.target.value as LeadStatus)}>
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Qualified">Qualified</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Priority</label>
                        <select className="w-full h-11 px-3 rounded-xl bg-surface border border-border/50 text-sm focus:outline-none focus:border-brand-purple" value={priority} onChange={e => setPriority(e.target.value as LeadPriority)}>
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                          <option value="Urgent">Urgent</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5 mt-4">
                      <label className="text-xs font-semibold text-text-secondary">Initial Notes</label>
                      <textarea rows={4} className="w-full p-3 rounded-xl bg-surface border border-border/50 text-sm focus:outline-none focus:border-brand-purple resize-none" placeholder="Any additional context..." value={notes} onChange={e => setNotes(e.target.value)} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-6 border-t border-border/50 bg-surface flex items-center justify-between shrink-0">
              <Button 
                variant="outline" 
                onClick={() => setStep(s => Math.max(1, s - 1))}
                disabled={step === 1}
              >
                Back
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-purple/90 text-bg"
                onClick={() => {
                  if (step < 3) {
                    if (step === 1 && (!firstName || !lastName || !email)) {
                      toast.error("Please fill in required fields.");
                      return;
                    }
                    setStep(s => s + 1);
                  }
                  else {
                    const newLead: Lead = {
                      id: `L-${Date.now()}`,
                      fullName: `${firstName} ${lastName}`.trim() || 'New Lead',
                      email: email || 'no-email@example.com',
                      phone: phone || '',
                      company: company || 'Unknown Company',
                      jobTitle: jobTitle || '',
                      industry: industry || '',
                      country: 'Unknown',
                      city: 'Unknown',
                      leadScore: 50,
                      status: status,
                      pipelineStage: 'Discovery',
                      priority: priority,
                      source: 'Direct',
                      assignedTo: { id: 'u1', name: 'Current User' },
                      createdDate: new Date().toISOString(),
                      lastContact: new Date().toISOString(),
                      nextFollowUp: new Date(Date.now() + 86400000).toISOString(),
                      dealValue: parseFloat(dealValue) || 0,
                      notes: notes || 'Created from UI',
                      tags: ['New'],
                      activityCount: 0,
                      meetingCount: 0,
                      emailCount: 0,
                      callCount: 0,
                      attachments: 0
                    };
                    addLead(newLead);
                    toast.success("Lead created successfully");
                    handleClose();
                  }
                }}
              >
                {step === 3 ? 'Save Lead' : 'Continue'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
