import { X, Upload, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../../components/ui/button';
import { useTeam } from '../hooks/useTeam';

export function AddMemberModal({ hook }: { hook: ReturnType<typeof useTeam> }) {
  if (!hook.isAddMemberOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={() => hook.setIsAddMemberOpen(false)} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-bg border border-border/50 shadow-2xl rounded-[32px] overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="px-6 py-5 border-b border-border/50 flex items-center justify-between bg-surface/50">
            <div>
              <h2 className="text-lg font-display font-bold text-text-primary">Add Team Member</h2>
              <p className="text-xs text-text-secondary mt-1">Create a new employee profile and set permissions.</p>
            </div>
            <button onClick={() => hook.setIsAddMemberOpen(false)} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto custom-scrollbar">
            
            {/* Avatar Upload */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-2xl bg-surface border-2 border-dashed border-border/50 flex flex-col items-center justify-center text-text-secondary hover:border-brand-purple hover:text-brand-purple transition-colors cursor-pointer group">
                <Upload className="w-6 h-6 mb-2 group-hover:-translate-y-1 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Upload Photo</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-text-primary mb-1">Profile Photo</p>
                <p className="text-xs text-text-secondary">JPG, GIF or PNG. Max size of 2MB.</p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-5 mb-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Full Name *</label>
                <input type="text" placeholder="e.g. John Doe" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Email Address *</label>
                <input type="email" placeholder="john@reaplatform.com" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Joining Date</label>
                <input type="date" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
            </div>

            <div className="h-px w-full bg-border/50 my-6" />

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Department *</label>
                <select className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50 appearance-none">
                  <option>Sales</option>
                  <option>Marketing</option>
                  <option>Operations</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Designation *</label>
                <input type="text" placeholder="e.g. Real Estate Agent" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Role / Permissions *</label>
                <select className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50 appearance-none">
                  <option>Agent</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Manager</label>
                <select className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50 appearance-none">
                  <option>Sarah Jenkins</option>
                  <option>Alex Mercer</option>
                  <option>None</option>
                </select>
              </div>
            </div>
            
          </div>
          
          <div className="p-6 border-t border-border/50 bg-surface/50 flex justify-end gap-3">
            <Button variant="outline" onClick={() => hook.setIsAddMemberOpen(false)} className="rounded-xl px-6">
              Cancel
            </Button>
            <Button className="rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white px-6 gap-2 font-bold shadow-md" onClick={() => hook.setIsAddMemberOpen(false)}>
              <Save className="w-4 h-4" /> Save Member
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
