import { useState } from 'react';
import { useDocumentDetails } from '../hooks/useDocumentDetails';
import { X, FileText, Image, FileSpreadsheet, Lock, History, MessageSquare, Share2, Download, Trash2, Sparkles, AlertTriangle, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DocumentPreview } from './DocumentPreview';
import dayjs from 'dayjs';

export function DocumentDrawer({ docId, onClose }: { docId: string | null; onClose: () => void }) {
  const { document, loading, versions, comments, activities, insights } = useDocumentDetails(docId || undefined);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  if (!docId) return null;

  const getIcon = (type?: string) => {
    switch(type) {
      case 'PDF': return <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center"><FileText className="w-6 h-6" /></div>;
      case 'Image': return <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center"><Image className="w-6 h-6" /></div>;
      case 'Spreadsheet': return <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center"><FileSpreadsheet className="w-6 h-6" /></div>;
      default: return <div className="w-12 h-12 rounded-xl bg-gray-500/10 text-gray-500 flex items-center justify-center"><FileText className="w-6 h-6" /></div>;
    }
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm" 
            onClick={onClose} 
          />
          
          <motion.div 
            initial={{ x: '100%', opacity: 0.5 }} 
            animate={{ x: 0, opacity: 1 }} 
            exit={{ x: '100%', opacity: 0.5 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-[500px] h-full bg-bg border-l border-border/50 shadow-2xl flex flex-col overflow-hidden"
          >
            {loading || !document ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-brand-purple border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="px-6 py-5 border-b border-border/50 bg-surface/50 flex items-start justify-between sticky top-0 z-10 backdrop-blur-md">
                  <div className="flex gap-4 items-start">
                    {getIcon(document.type)}
                    <div>
                      <h2 className="text-lg font-display font-bold text-text-primary leading-tight flex items-center gap-2">
                        {document.name}
                        {document.tags.includes('Confidential') && <Lock className="w-3.5 h-3.5 text-amber-500" />}
                      </h2>
                      <p className="text-xs text-text-secondary mt-1">{(document.size / 1024 / 1024).toFixed(2)} MB • {document.owner}</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors shrink-0">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Action Bar */}
                <div className="px-6 py-3 border-b border-border/50 bg-surface flex items-center gap-2 overflow-x-auto">
                  <button onClick={() => setIsPreviewOpen(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-brand-purple hover:bg-brand-purple/90 transition-colors shadow-sm">
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-text-primary bg-bg border border-border/50 hover:bg-brand-purple/5 transition-colors">
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-text-primary bg-bg border border-border/50 hover:bg-brand-purple/5 transition-colors">
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-danger bg-danger/5 border border-danger/20 hover:bg-danger/10 transition-colors ml-auto">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                
                {/* AI Insights */}
                {insights && (
                  <div className="bg-surface border border-brand-purple/20 rounded-2xl p-4 shadow-[0_0_15px_rgba(139,92,246,0.05)]">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-brand-purple" />
                      <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider">AI Document Summary</h3>
                    </div>
                    <p className="text-sm text-text-secondary mb-4 leading-relaxed">{insights.summary}</p>
                    
                    {insights.riskAlerts.length > 0 && (
                      <div className="bg-danger/5 border border-danger/20 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-2 text-danger">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wider">Risk Detected</span>
                        </div>
                        <ul className="text-xs text-danger/80 space-y-1 ml-6 list-disc">
                          {insights.riskAlerts.map((alert, i) => <li key={i}>{alert}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Metadata */}
                <div>
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Information</h3>
                  <div className="bg-surface border border-border/50 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-xs text-text-secondary">Related Property</span>
                      <span className="text-xs font-medium text-text-primary">{document.propertyName || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-text-secondary">Related Client</span>
                      <span className="text-xs font-medium text-text-primary">{document.clientName || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-text-secondary">Created Date</span>
                      <span className="text-xs font-medium text-text-primary">{dayjs(document.createdDate).format('MMM D, YYYY h:mm A')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-text-secondary">Status</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-surface border border-border/50 text-text-primary uppercase">{document.status}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {document.tags.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {document.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-bold bg-bg border border-border/50 text-text-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Version History */}
                <div>
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 flex items-center gap-2">
                    <History className="w-4 h-4" /> Version History
                  </h3>
                  <div className="space-y-3">
                    {versions.map(v => (
                      <div key={v.id} className="bg-surface border border-border/50 rounded-xl p-3 flex justify-between items-start">
                        <div>
                          <p className="text-sm font-bold text-text-primary">{v.versionNumber}</p>
                          <p className="text-xs text-text-secondary mt-0.5">by {v.updatedBy} • {dayjs(v.timestamp).format('MMM D, YYYY')}</p>
                        </div>
                        <button className="text-xs font-bold text-brand-purple hover:underline">Restore</button>
                      </div>
                    ))}
                    {versions.length === 0 && <p className="text-xs text-text-secondary italic">No previous versions.</p>}
                  </div>
                </div>

                {/* Comments */}
                <div>
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> Comments
                  </h3>
                  <div className="space-y-4">
                    {comments.map(c => (
                      <div key={c.id} className="flex gap-3">
                        <img src={`https://i.pravatar.cc/150?u=${c.user}`} alt={c.user} className="w-8 h-8 rounded-full border border-border/50" />
                        <div className="flex-1 bg-surface border border-border/50 rounded-xl rounded-tl-none p-3">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-xs font-bold text-text-primary">{c.user}</span>
                            <span className="text-[10px] text-text-secondary">{dayjs(c.timestamp).fromNow()}</span>
                          </div>
                          <p className="text-sm text-text-secondary">{c.text}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-2 mt-2">
                      <input type="text" placeholder="Add a comment..." className="flex-1 bg-bg border border-border/50 rounded-xl px-3 text-sm focus:outline-none focus:border-brand-purple" />
                      <button className="px-4 py-2 bg-brand-purple text-white rounded-xl text-sm font-bold">Post</button>
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
    <DocumentPreview document={document} isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
  </>
  );
}
