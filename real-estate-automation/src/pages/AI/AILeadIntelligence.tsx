import { useState } from 'react';
import { Search, Filter, X, ChevronRight, Zap, Target } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiLeads } from '../../mock/ai/mockData';
import type { AILead } from '../../mock/ai/types';
import { cn } from '../../lib/utils/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function AILeadIntelligence() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState<AILead | null>(null);

  const filteredLeads = mockAiLeads.filter(l => 
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.intent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAction = () => {
    console.log(`Toast: Executing recommended action for ${selectedLead?.name}`);
  };

  const getTemperatureColor = (temp: string) => {
    switch (temp) {
      case 'Hot': return 'bg-danger text-bg';
      case 'Warm': return 'bg-warning text-bg';
      case 'Cold': return 'bg-primary text-bg';
      case 'Critical': return 'bg-danger/20 text-danger border border-danger/50';
      default: return 'bg-surface border border-border text-text-primary';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-danger';
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Lead Intelligence" 
        description="Understand which leads are ready to convert and which need attention."
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search leads by name or intent..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors text-sm">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Lead</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">AI Score</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Temperature</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Intent</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Property Interest</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">AI Status</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredLeads.map(lead => (
                <tr 
                  key={lead.id} 
                  className="hover:bg-surface-hover/50 transition-colors cursor-pointer group"
                  onClick={() => setSelectedLead(lead)}
                >
                  <td className="px-6 py-4 text-sm font-bold text-text-primary">{lead.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 bg-bg rounded-full h-1.5 overflow-hidden">
                        <div className={cn("h-full", lead.score >= 80 ? 'bg-success' : lead.score >= 50 ? 'bg-warning' : 'bg-danger')} style={{ width: `${lead.score}%` }} />
                      </div>
                      <span className={cn("text-sm font-bold", getScoreColor(lead.score))}>{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase", getTemperatureColor(lead.temperature))}>
                      {lead.temperature}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{lead.intent}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{lead.property}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      lead.status === 'AI Handling' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <ChevronRight className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLead(null)}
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
                <h2 className="text-xl font-bold text-text-primary">Intelligence Report</h2>
                <button onClick={() => setSelectedLead(null)} className="p-2 text-text-secondary hover:bg-surface-hover rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">{selectedLead.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className={cn("px-2 py-1 rounded text-xs font-bold uppercase", getTemperatureColor(selectedLead.temperature))}>
                      {selectedLead.temperature}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      selectedLead.status === 'AI Handling' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                    }`}>
                      {selectedLead.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-bg border border-border/50 rounded-xl text-center">
                    <Zap className="w-6 h-6 text-warning mx-auto mb-2" />
                    <p className="text-xs text-text-secondary uppercase font-bold mb-1">AI Score</p>
                    <p className={cn("text-2xl font-bold", getScoreColor(selectedLead.score))}>{selectedLead.score}</p>
                  </div>
                  <div className="p-4 bg-bg border border-border/50 rounded-xl text-center">
                    <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs text-text-secondary uppercase font-bold mb-1">Engagement</p>
                    <p className="text-2xl font-bold text-text-primary">{selectedLead.engagement}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-text-primary border-b border-border/50 pb-2">Profile Matrix</h4>
                  <div className="grid grid-cols-2 gap-y-4">
                    <div>
                      <p className="text-[10px] text-text-secondary uppercase font-bold">Intent</p>
                      <p className="text-sm font-medium text-text-primary mt-1">{selectedLead.intent}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-secondary uppercase font-bold">Budget</p>
                      <p className="text-sm font-medium text-text-primary mt-1">{selectedLead.budget}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-secondary uppercase font-bold">Timeline</p>
                      <p className="text-sm font-medium text-text-primary mt-1">{selectedLead.timeline}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-secondary uppercase font-bold">Property</p>
                      <p className="text-sm font-medium text-text-primary mt-1">{selectedLead.property}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-text-primary border-b border-border/50 pb-2">AI Summary</h4>
                  <p className="text-sm text-text-secondary leading-relaxed bg-bg p-4 rounded-lg border border-border">
                    "{selectedLead.aiSummary}"
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-text-primary border-b border-border/50 pb-2">Next Best Action</h4>
                  <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                    <p className="text-sm font-medium text-primary mb-3">
                      {selectedLead.nextBestAction}
                    </p>
                    <button 
                      onClick={handleAction}
                      className="w-full py-2 bg-primary text-bg rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors"
                    >
                      {selectedLead.recommendedAction}
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </ContentContainer>
  );
}
