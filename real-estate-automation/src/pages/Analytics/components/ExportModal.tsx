import { X, FileDown, CheckCircle2, FileText, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';

export function ExportModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [exporting, setExporting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [format, setFormat] = useState<'PDF' | 'Excel'>('PDF');

  if (!isOpen) return null;

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    }, 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={!exporting ? onClose : undefined} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-bg border border-border/50 shadow-2xl rounded-[32px] overflow-hidden flex flex-col"
        >
          <div className="px-6 py-5 border-b border-border/50 flex items-center justify-between bg-surface/50">
            <div>
              <h2 className="text-lg font-display font-bold text-text-primary">Export Dashboard</h2>
            </div>
            <button onClick={onClose} disabled={exporting} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors disabled:opacity-50">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} 
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Export Complete!</h3>
                <p className="text-text-secondary">Your {format} report has been downloaded successfully.</p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                
                <div>
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 block">Format</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setFormat('PDF')}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                        format === 'PDF' ? 'border-brand-purple bg-brand-purple/5' : 'border-border/50 bg-surface hover:border-brand-purple/30'
                      }`}
                    >
                      <FileText className={`w-8 h-8 mb-2 ${format === 'PDF' ? 'text-brand-purple' : 'text-text-secondary'}`} />
                      <span className={`font-bold ${format === 'PDF' ? 'text-brand-purple' : 'text-text-primary'}`}>PDF Report</span>
                    </button>
                    
                    <button 
                      onClick={() => setFormat('Excel')}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                        format === 'Excel' ? 'border-green-500 bg-green-500/5' : 'border-border/50 bg-surface hover:border-green-500/30'
                      }`}
                    >
                      <Calendar className={`w-8 h-8 mb-2 ${format === 'Excel' ? 'text-green-500' : 'text-text-secondary'}`} />
                      <span className={`font-bold ${format === 'Excel' ? 'text-green-500' : 'text-text-primary'}`}>Excel Raw Data</span>
                    </button>
                  </div>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                  <p className="text-xs text-amber-500 font-medium">Exporting the Executive Dashboard will include all current filter states (Date: This Quarter).</p>
                </div>

                <Button 
                  onClick={handleExport}
                  disabled={exporting}
                  className="w-full bg-brand-purple text-white hover:bg-brand-purple/90 rounded-xl h-12 font-bold shadow-md"
                >
                  {exporting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating {format}...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <FileDown className="w-4 h-4" /> Download Report
                    </span>
                  )}
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
