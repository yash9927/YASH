import * as Dialog from '@radix-ui/react-dialog';
import { X, AlignLeft, Calendar as CalIcon, User, Tag } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export function TaskModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] gap-4 bg-bg border border-border/50 p-0 shadow-xl rounded-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl overflow-hidden">
          
          <div className="flex items-center justify-between p-6 border-b border-border/50 bg-surface/50 backdrop-blur-sm">
            <Dialog.Title className="text-xl font-display font-semibold text-text-primary tracking-tight">
              Create New Task
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="rounded-full w-8 h-8 flex items-center justify-center bg-surface hover:bg-surface-hover text-text-secondary transition-colors border border-border/50">
                <X className="w-4 h-4" />
                <span className="sr-only">Close</span>
              </button>
            </Dialog.Close>
          </div>

          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <form className="space-y-5">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Task Title</label>
                <div className="relative">
                  <AlignLeft className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input type="text" placeholder="e.g. Prepare Closing Documents" className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 text-text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Due Date</label>
                  <div className="relative">
                    <CalIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input type="date" className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Priority</label>
                  <select className="w-full px-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary appearance-none">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Assignee</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <select className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary appearance-none">
                      <option>Sarah Jenkins (Me)</option>
                      <option>Alex Mercer</option>
                      <option>Marketing Team</option>
                      <option>Legal Team</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Category</label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <select className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary appearance-none">
                      <option>Admin</option>
                      <option>Follow-ups</option>
                      <option>Meetings</option>
                      <option>Property Visits</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Description</label>
                <div className="relative">
                  <AlignLeft className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
                  <textarea rows={3} placeholder="Add detailed instructions or notes..." className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary resize-none" />
                </div>
              </div>

            </form>
          </div>

          <div className="flex items-center justify-end gap-3 p-6 border-t border-border/50 bg-surface/50 backdrop-blur-sm">
            <Button variant="ghost" onClick={onClose} className="rounded-xl h-10 px-6 font-semibold text-text-secondary hover:text-text-primary">
              Cancel
            </Button>
            <Button onClick={onClose} className="rounded-xl h-10 px-8 font-semibold bg-brand-purple text-white shadow-md hover:bg-brand-purple/90">
              Save Task
            </Button>
          </div>
          
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
