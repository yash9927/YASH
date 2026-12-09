import { toast } from 'sonner';
import { useState } from 'react';
import { Search, User, Bot, AlertTriangle, MessageSquare, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAiConversations } from '../../mock/ai/mockData';
import type { AIConversation } from '../../mock/ai/types';
import { cn } from '../../lib/utils/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function AIConversations() {
  const [conversations, setConversations] = useState<AIConversation[]>(mockAiConversations);
  const [activeId, setActiveId] = useState<string | null>(conversations[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeConv = conversations.find(c => c.id === activeId);

  const filteredConversations = conversations.filter(c => 
    c.leadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.intent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTakeOver = () => {
    if (!activeConv) return;
    toast('');
    setConversations(prev => prev.map(c => 
      c.id === activeConv.id ? { ...c, status: 'Human Handling' } : c
    ));
  };

  const handleResumeAI = () => {
    if (!activeConv) return;
    toast('');
    setConversations(prev => prev.map(c => 
      c.id === activeConv.id ? { ...c, status: 'AI Handling' } : c
    ));
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Conversations" 
        description="Monitor and manage conversations currently handled by AI."
      />

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)] min-h-[600px] mb-8">
        
        {/* Left: Conversation List */}
        <div className={`w-full lg:w-[400px] bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col overflow-hidden shrink-0 ${activeId ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-border/50 flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto hidden-scrollbar pb-1">
              <button className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-semibold whitespace-nowrap">All</button>
              <button className="px-3 py-1 bg-surface hover:bg-surface-hover border border-border text-text-secondary rounded-full text-xs font-semibold whitespace-nowrap">AI Handling</button>
              <button className="px-3 py-1 bg-surface hover:bg-surface-hover border border-border text-text-secondary rounded-full text-xs font-semibold whitespace-nowrap">Human Required</button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto hidden-scrollbar">
            {filteredConversations.map(conv => (
              <div 
                key={conv.id}
                onClick={() => setActiveId(conv.id)}
                className={cn(
                  "p-4 border-b border-border/50 cursor-pointer transition-colors hover:bg-surface-hover/50",
                  activeId === conv.id ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-text-primary text-sm">{conv.leadName}</h4>
                  <span className="text-xs text-text-secondary">
                    {new Date(conv.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
                <p className="text-sm text-text-secondary truncate mb-3">{conv.lastMessage}</p>
                <div className="flex flex-wrap gap-2 items-center justify-between">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    conv.status === 'AI Handling' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                  )}>
                    {conv.status}
                  </span>
                  <div className="flex gap-2 items-center">
                    {conv.priority === 'High' && <span className="w-2 h-2 rounded-full bg-danger"></span>}
                    <span className="text-xs font-bold text-primary">Score: {conv.leadScore}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Conversation Detail */}
        <div className={`flex-1 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col overflow-hidden ${!activeId ? 'hidden lg:flex' : 'flex'}`}>
          {activeConv ? (
            <>
              {/* Detail Header */}
              <div className="p-4 border-b border-border/50 bg-surface flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button onClick={() => setActiveId(null)} className="lg:hidden p-2 -ml-2 text-text-secondary hover:text-text-primary">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                    {activeConv.leadName.charAt(0)}
                  </div>
                  <div>
                    <h2 className="font-bold text-text-primary text-lg">{activeConv.leadName}</h2>
                    <p className="text-xs text-text-secondary">{activeConv.propertyInterest}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {activeConv.status === 'AI Handling' ? (
                    <button 
                      onClick={handleTakeOver}
                      className="px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
                    >
                      Take Over
                    </button>
                  ) : (
                    <button 
                      onClick={handleResumeAI}
                      className="px-4 py-2 bg-success text-bg text-sm font-medium rounded-lg hover:bg-success/90 transition-colors"
                    >
                      Resume AI
                    </button>
                  )}
                  <button className="px-3 py-2 bg-bg border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors">
                    Schedule
                  </button>
                </div>
              </div>

              {/* Takeover Banner */}
              <AnimatePresence>
                {activeConv.status === 'Human Handling' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-primary/10 border-b border-primary/20 p-3 flex items-center gap-3 text-primary text-sm font-medium overflow-hidden"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    AI has paused. You are now manually handling this conversation.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-6 bg-bg space-y-6">
                {activeConv.messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.sender === 'Lead' ? '' : 'ml-auto flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'Lead' ? 'bg-primary/10 text-primary' : 'bg-surface border border-border text-primary'}`}>
                      {msg.sender === 'Lead' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`flex flex-col gap-1 ${msg.sender === 'Lead' ? 'items-start' : 'items-end'}`}>
                      <div className={`px-4 py-3 rounded-2xl text-sm shadow-sm ${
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
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border/50 bg-surface">
                {activeConv.status === 'AI Handling' ? (
                  <div className="w-full text-center p-4 bg-bg border border-dashed border-border rounded-lg text-text-secondary text-sm">
                    AI is currently handling this conversation. Click <span className="font-bold text-primary">Take Over</span> to send manual messages.
                  </div>
                ) : (
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Type a message..." 
                      className="w-full pl-4 pr-12 py-3 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-bg rounded-lg hover:bg-primary-hover">
                      <ArrowLeft className="w-4 h-4 rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-text-secondary p-8 text-center">
              <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
              <p className="font-medium text-lg text-text-primary mb-2">No conversation selected</p>
              <p className="text-sm">Select a conversation from the left to view details and manage AI handoffs.</p>
            </div>
          )}
        </div>
      </div>
    </ContentContainer>
  );
}
