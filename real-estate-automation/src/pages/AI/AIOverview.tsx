import { useState } from 'react';
import { Bot, Settings, Activity, Clock, MessageSquare, Target, User, BadgeAlert } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiKpis, mockAiActivities, mockAiConversations } from '../../mock/ai/mockData';
import { AIStatusIndicator } from './components/AIStatusIndicator';
import { AIKpiCard } from './components/AIKpiCard';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AIOverview() {
  const navigate = useNavigate();
  const [aiStatus, setAiStatus] = useState<'Online' | 'Paused'>('Online');
  const snapshotConv = mockAiConversations[0];

  const handleToggleStatus = () => {
    setAiStatus(prev => prev === 'Online' ? 'Paused' : 'Online');
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'calendar': return <Clock className="w-4 h-4 text-primary" />;
      case 'flame': return <Target className="w-4 h-4 text-success" />;
      case 'message': return <MessageSquare className="w-4 h-4 text-text-secondary" />;
      case 'alert': return <BadgeAlert className="w-4 h-4 text-danger" />;
      default: return <Activity className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Assistant" 
        description="Monitor AI activity, lead engagement and automated conversations across your CRM."
        actions={
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/app/ai/activity')}
              className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Activity className="w-4 h-4" /> View Activity
            </button>
            <button 
              onClick={() => navigate('/app/ai/settings')}
              className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Settings className="w-4 h-4" /> Configure AI
            </button>
            <button 
              onClick={handleToggleStatus}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                aiStatus === 'Online' 
                  ? 'bg-surface border border-border text-text-primary hover:bg-surface-hover' 
                  : 'bg-primary text-bg hover:bg-primary-hover'
              }`}
            >
              <Bot className="w-4 h-4" /> {aiStatus === 'Online' ? 'Pause AI' : 'Resume AI'}
            </button>
          </div>
        }
      />

      <div className="mb-8">
        <AIStatusIndicator status={aiStatus} />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {mockAiKpis.map(kpi => (
          <AIKpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Live Activity Feed */}
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col">
          <div className="p-5 border-b border-border/50 flex justify-between items-center">
            <h3 className="font-bold text-text-primary">Live AI Activity</h3>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-4 overflow-y-auto max-h-[450px]">
            {mockAiActivities.map((act, index) => (
              <motion.div 
                key={act.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-3"
              >
                <div className="mt-1 w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center shrink-0">
                  {getActivityIcon(act.iconType)}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{act.title}</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {new Date(act.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Conversation Snapshot */}
        <div className="lg:col-span-2 bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-border/50 flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="font-bold text-text-primary flex items-center gap-2 mb-3">
                Live Conversation Snapshot
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium border border-primary/20">AI Handling</span>
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div>
                  <p className="text-[10px] uppercase font-bold text-text-secondary">Lead</p>
                  <p className="text-sm font-medium text-text-primary">{snapshotConv.leadName}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-text-secondary">AI Score</p>
                  <p className="text-sm font-bold text-success">{snapshotConv.leadScore}/100</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-text-secondary">Intent</p>
                  <p className="text-sm font-medium text-text-primary">{snapshotConv.intent}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-text-secondary">Property Interest</p>
                  <p className="text-sm font-medium text-text-primary">{snapshotConv.propertyInterest}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 bg-bg flex-1 overflow-y-auto space-y-6">
            {snapshotConv.messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 max-w-[80%] ${msg.sender === 'Lead' ? '' : 'ml-auto flex-row-reverse'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'Lead' ? 'bg-primary/10 text-primary' : 'bg-surface border border-border text-primary'}`}>
                  {msg.sender === 'Lead' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`flex flex-col gap-1 ${msg.sender === 'Lead' ? 'items-start' : 'items-end'}`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm ${
                    msg.sender === 'Lead' 
                      ? 'bg-surface border border-border text-text-primary rounded-tl-sm' 
                      : 'bg-primary text-bg rounded-tr-sm'
                  }`}>
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-text-secondary font-medium">
                    {msg.timestamp}
                    {msg.isAIGenerated && (
                      <span className="flex items-center gap-1 text-primary">
                        <Bot className="w-3 h-3" /> AI Generated ({msg.confidence}%)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {/* AI Typing Indicator */}
            {aiStatus === 'Online' && (
              <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-surface border border-border text-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-primary text-bg rounded-tr-sm flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-bg/50 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-bg/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-1.5 h-1.5 bg-bg/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border/50 bg-surface flex justify-end gap-3">
            <button className="px-4 py-2 bg-bg border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors">
              View Lead
            </button>
            <button className="px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
              Take Over
            </button>
          </div>

        </div>
      </div>
    </ContentContainer>
  );
}
