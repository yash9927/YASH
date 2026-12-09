
import { X, Clock, Play, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { AutomationRun } from '../../../mock/automations/types';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils/utils';

interface RunDetailsDrawerProps {
  run: AutomationRun | null;
  onClose: () => void;
}

export function RunDetailsDrawer({ run, onClose }: RunDetailsDrawerProps) {
  if (!run) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-40"
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-surface border-l border-border shadow-2xl z-50 flex flex-col"
      >
        <div className="p-6 border-b border-border/50 flex justify-between items-center bg-surface">
          <div>
            <h2 className="text-xl font-bold text-text-primary">Run Details</h2>
            <p className="text-xs text-text-secondary mt-1">{run.workflowName}</p>
          </div>
          <button onClick={onClose} className="p-2 text-text-secondary hover:bg-surface-hover rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-bg space-y-6">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-surface border border-border/50 rounded-xl">
              <p className="text-xs text-text-secondary uppercase font-bold mb-1">Status</p>
              <div className="flex items-center gap-2">
                {run.status === 'Success' ? <CheckCircle2 className="w-4 h-4 text-success" /> : 
                 run.status === 'Failed' ? <AlertCircle className="w-4 h-4 text-danger" /> : 
                 <Play className="w-4 h-4 text-primary" />}
                <p className="text-sm font-bold text-text-primary">{run.status}</p>
              </div>
            </div>
            <div className="p-4 bg-surface border border-border/50 rounded-xl">
              <p className="text-xs text-text-secondary uppercase font-bold mb-1">Duration</p>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-text-secondary" />
                <p className="text-sm font-bold text-text-primary">{run.duration}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-surface border border-border/50 rounded-xl space-y-3">
            <div>
              <p className="text-[10px] text-text-secondary uppercase font-bold">Started At</p>
              <p className="text-sm font-medium text-text-primary mt-1">{new Date(run.startedAt).toLocaleString()}</p>
            </div>
            {run.leadName && (
              <div>
                <p className="text-[10px] text-text-secondary uppercase font-bold">Target Lead</p>
                <p className="text-sm font-medium text-primary mt-1 cursor-pointer">{run.leadName}</p>
              </div>
            )}
            {run.status === 'Failed' && (
              <div className="bg-danger/10 border border-danger/20 p-3 rounded-lg mt-4">
                <p className="text-xs font-bold text-danger mb-1">Failure Reason</p>
                <p className="text-sm text-danger">{run.failureReason}</p>
                <button className="mt-3 px-3 py-1.5 bg-danger text-bg rounded font-medium text-xs">Retry Run</button>
              </div>
            )}
          </div>

          <div>
            <h4 className="font-bold text-text-primary mb-4 flex items-center gap-2">Execution Timeline</h4>
            <div className="relative pl-6 border-l-2 border-border/50 space-y-6">
              {run.steps.map((step, _idx) => (
                <div key={step.id} className="relative">
                  <span className={cn(
                    "absolute -left-[33px] top-1 w-4 h-4 rounded-full border-2 bg-surface",
                    step.status === 'Success' ? 'border-success' : step.status === 'Failed' ? 'border-danger' : 'border-border'
                  )} />
                  <div>
                    <div className="flex justify-between items-start">
                      <h5 className={cn("text-sm font-bold", step.status === 'Failed' ? 'text-danger' : 'text-text-primary')}>
                        {step.name}
                      </h5>
                      <span className="text-xs text-text-secondary">{step.duration}</span>
                    </div>
                    {step.details && (
                      <p className="text-xs text-text-secondary mt-1 bg-surface border border-border/50 p-2 rounded">
                        {step.details}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
