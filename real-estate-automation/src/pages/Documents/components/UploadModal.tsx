import { X, UploadCloud, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';

export function UploadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleUpload();
  };

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={!uploading ? onClose : undefined} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-bg border border-border/50 shadow-2xl rounded-[32px] overflow-hidden flex flex-col"
        >
          <div className="px-8 py-6 border-b border-border/50 flex items-center justify-between bg-surface/50">
            <div>
              <h2 className="text-xl font-display font-bold text-text-primary">Upload Document</h2>
              <p className="text-sm text-text-secondary mt-1">Upload securely to your enterprise storage.</p>
            </div>
            <button onClick={onClose} disabled={uploading} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors disabled:opacity-50">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8">
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} 
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Upload Complete!</h3>
                <p className="text-text-secondary">Your document has been securely processed and stored.</p>
              </motion.div>
            ) : (
              <div 
                className={`border-2 border-dashed rounded-[24px] p-12 text-center transition-all ${
                  dragActive 
                    ? 'border-brand-purple bg-brand-purple/5' 
                    : 'border-border/50 hover:border-brand-purple/30 bg-surface'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="flex justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${dragActive ? 'bg-brand-purple text-white shadow-lg' : 'bg-brand-purple/10 text-brand-purple'}`}>
                    <UploadCloud className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {dragActive ? 'Drop file here' : 'Drag & drop your file here'}
                </h3>
                <p className="text-sm text-text-secondary mb-6 max-w-sm mx-auto">
                  Supports PDF, DOCX, XLSX, JPG, PNG up to 50MB. All files are encrypted at rest.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Button 
                    onClick={handleUpload}
                    disabled={uploading}
                    className="bg-brand-purple text-white hover:bg-brand-purple/90 rounded-xl px-8 h-12 font-bold shadow-md"
                  >
                    {uploading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Uploading...
                      </span>
                    ) : 'Browse Files'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
