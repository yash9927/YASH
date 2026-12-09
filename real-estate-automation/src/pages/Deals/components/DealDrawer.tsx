import { useDealDetails } from '../hooks/useDealDetails';
import { X, User, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DealTimeline } from './DealTimeline';
import { AISidePanel } from './AISidePanel';
import dayjs from 'dayjs';

export function DealDrawer({ dealId, onClose }: { dealId: string | null; onClose: () => void }) {
  const { deal, loading, timeline, insights } = useDealDetails(dealId || undefined);

  if (!dealId) return null;

  return (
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
          className="relative w-full max-w-[800px] h-full bg-bg border-l border-border/50 shadow-2xl flex flex-col overflow-hidden"
        >
          {loading || !deal ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-brand-purple border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="px-6 py-5 border-b border-border/50 bg-surface/50 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-xl font-display font-bold text-text-primary">{deal.name}</h2>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-brand-purple text-white shadow-sm">
                      {deal.stage}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">ID: {deal.id} • Created {dayjs(deal.createdDate).format('MMM D, YYYY')}</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                
                {/* Meta Overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Value</p>
                    <p className="text-lg font-bold text-brand-purple">${new Intl.NumberFormat().format(deal.expectedRevenue)}</p>
                  </div>
                  <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Probability</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-bg rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${deal.probability}%` }} />
                      </div>
                      <span className="text-sm font-bold text-text-primary">{deal.probability}%</span>
                    </div>
                  </div>
                  <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Closing Date</p>
                    <p className="text-sm font-bold text-text-primary">{dayjs(deal.closingDate).format('MMM D, YYYY')}</p>
                  </div>
                  <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Assigned Agent</p>
                    <div className="flex items-center gap-2">
                      <img src={`https://i.pravatar.cc/150?u=${deal.assignedAgent}`} alt={deal.assignedAgent} className="w-5 h-5 rounded-full" />
                      <p className="text-sm font-bold text-text-primary truncate">{deal.assignedAgent}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Client Info */}
                  <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <User className="w-4 h-4 text-brand-purple" /> Client Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Name</span>
                        <span className="text-sm font-bold text-text-primary">{deal.clientName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">ID</span>
                        <span className="text-sm font-bold text-text-primary">{deal.clientId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Source</span>
                        <span className="text-sm font-bold text-text-primary">{deal.source}</span>
                      </div>
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-brand-purple" /> Property Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Name</span>
                        <span className="text-sm font-bold text-text-primary">{deal.propertyName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">ID</span>
                        <span className="text-sm font-bold text-text-primary">{deal.propertyId}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Insights & Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  <div className="md:col-span-3">
                    <h3 className="text-lg font-display font-bold text-text-primary mb-4">Activity History</h3>
                    <DealTimeline events={timeline} />
                  </div>
                  
                  <div className="md:col-span-2 space-y-6">
                    <AISidePanel insights={insights} />
                    
                    {/* Tags */}
                    <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
                      <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {deal.tags.map(tag => (
                          <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-bold bg-bg border border-border/50 text-text-secondary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
