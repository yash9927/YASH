import { useState } from 'react';
import { Search, Activity, MessageSquare, Clock, Target, BadgeAlert } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiActivities } from '../../mock/ai/mockData';
import { motion } from 'framer-motion';

export function AIActivity() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredActivities = mockAiActivities.filter(a => 
    (filterType === 'All' || a.type === filterType) &&
    (a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
     (a.leadName && a.leadName.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'calendar': return <Clock className="w-5 h-5 text-primary" />;
      case 'flame': return <Target className="w-5 h-5 text-success" />;
      case 'message': return <MessageSquare className="w-5 h-5 text-text-secondary" />;
      case 'alert': return <BadgeAlert className="w-5 h-5 text-danger" />;
      default: return <Activity className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Activity Timeline" 
        description="A complete timeline of everything the AI has done across the CRM."
      />

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search activity..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto hidden-scrollbar pb-1">
          {['All', 'Message', 'Qualification', 'Appointment', 'Handoff'].map(type => (
            <button 
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                filterType === type 
                  ? 'bg-primary text-bg' 
                  : 'bg-surface border border-border text-text-secondary hover:bg-surface-hover'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6 mb-10 max-w-4xl mx-auto">
        <div className="relative pl-8 border-l-2 border-border/50 space-y-10">
          {filteredActivities.map((act, index) => (
            <motion.div 
              key={act.id} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[45px] top-1 bg-surface border-2 border-border w-10 h-10 rounded-full flex items-center justify-center">
                {getActivityIcon(act.iconType)}
              </span>
              <div className="bg-bg border border-border/50 p-4 rounded-xl shadow-sm cursor-pointer hover:border-primary/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-text-primary">{act.title}</h4>
                  <span className="text-xs font-medium text-text-secondary whitespace-nowrap ml-4">
                    {new Date(act.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-text-secondary">
                  <span className="bg-surface px-2 py-0.5 rounded font-medium border border-border/50">Type: {act.type}</span>
                  {act.previousState && act.newState && (
                    <span className="bg-surface px-2 py-0.5 rounded font-medium border border-border/50">
                      {act.previousState} &rarr; {act.newState}
                    </span>
                  )}
                  {act.reason && (
                    <span className="bg-danger/10 text-danger px-2 py-0.5 rounded font-medium">
                      {act.reason}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {filteredActivities.length === 0 && (
            <div className="text-center py-10 text-text-secondary">
              <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No activity matches your filters.</p>
            </div>
          )}
        </div>
      </div>
    </ContentContainer>
  );
}
