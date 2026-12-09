import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Loader2 } from 'lucide-react';
import type { Integration } from '../../../mock/integrations/types';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  integration: Integration | null;
  onSuccess: (id: string) => void;
}

export function ConnectModal({ isOpen, onClose, integration, onSuccess }: ConnectModalProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  if (!isOpen || !integration) return null;

  const handleConnect = () => {
    setIsConnecting(true);
    // Simulate OAuth / Connection delay
    setTimeout(() => {
      setIsConnecting(false);
      onSuccess(integration.id);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={!isConnecting ? onClose : undefined}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-surface border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-border/50">
            <h2 className="text-lg font-bold text-text-primary">Connect {integration.name}</h2>
            <button 
              onClick={onClose} 
              disabled={isConnecting}
              className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-bg border border-border/50 rounded-xl flex items-center justify-center text-text-secondary shadow-sm">
                <span className="font-bold text-2xl">{integration.name.charAt(0)}</span>
              </div>
            </div>

            <p className="text-sm text-text-secondary text-center mb-6">
              REA Platform would like to access your {integration.name} account to sync data and automate workflows.
            </p>

            <div className="bg-bg border border-border/50 rounded-lg p-4 space-y-3 mb-6">
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">Read and write access</h4>
                  <p className="text-xs text-text-secondary mt-0.5">We will be able to read and modify data on your behalf.</p>
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-border/50">
                <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">Secure connection</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Your credentials are encrypted and never stored in plain text.</p>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-text-secondary text-center mb-6 px-4">
              By clicking "Allow Access", you agree to the terms of service and privacy policy of both REA Platform and {integration.provider}.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={onClose} 
                disabled={isConnecting}
                className="flex-1 px-4 py-2 text-sm font-medium text-text-primary bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleConnect}
                disabled={isConnecting}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-bg bg-primary rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-80"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  'Allow Access'
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
