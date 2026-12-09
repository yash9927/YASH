import { X, Save, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../../components/ui/button';
import { useRoles } from '../hooks/useRoles';

export function CreateRoleModal({ hook }: { hook: ReturnType<typeof useRoles> }) {
  if (!hook.isCreateModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={() => hook.setIsCreateModalOpen(false)} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-bg border border-border/50 shadow-2xl rounded-[32px] overflow-hidden flex flex-col"
        >
          <div className="px-6 py-5 border-b border-border/50 flex items-center justify-between bg-surface/50">
            <div>
              <h2 className="text-lg font-display font-bold text-text-primary">Create Custom Role</h2>
              <p className="text-xs text-text-secondary mt-1">Define a new permission group.</p>
            </div>
            <button onClick={() => hook.setIsCreateModalOpen(false)} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto custom-scrollbar">
            
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Role Name *</label>
                <input type="text" placeholder="e.g. Content Writer" className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50" />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Description</label>
                <textarea rows={3} placeholder="Briefly describe the purpose of this role..." className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50 resize-none custom-scrollbar" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                  <Copy className="w-3.5 h-3.5" /> Clone Permissions From
                </label>
                <select className="w-full bg-surface border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-brand-purple/50 appearance-none">
                  <option>Start Blank</option>
                  <option>Administrator</option>
                  <option>Sales Manager</option>
                  <option>Sales Agent</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider block">Role Color Tag</label>
                <div className="flex gap-3">
                  <button className="w-8 h-8 rounded-full bg-brand-purple shadow-[0_0_15px_rgba(139,92,246,0.3)] border-2 border-white/20" />
                  <button className="w-8 h-8 rounded-full bg-success opacity-50 hover:opacity-100 transition-opacity" />
                  <button className="w-8 h-8 rounded-full bg-amber-500 opacity-50 hover:opacity-100 transition-opacity" />
                  <button className="w-8 h-8 rounded-full bg-blue-500 opacity-50 hover:opacity-100 transition-opacity" />
                  <button className="w-8 h-8 rounded-full bg-pink-500 opacity-50 hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
            
          </div>
          
          <div className="p-6 border-t border-border/50 bg-surface/50 flex justify-end gap-3">
            <Button variant="outline" onClick={() => hook.setIsCreateModalOpen(false)} className="rounded-xl px-6">
              Cancel
            </Button>
            <Button className="rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white px-6 gap-2 font-bold shadow-md" onClick={() => hook.setIsCreateModalOpen(false)}>
              <Save className="w-4 h-4" /> Create Role
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
