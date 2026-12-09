
import { useConversations } from './hooks/useConversations';
import { FolderRail } from './components/FolderRail';
import { ConversationList } from './components/ConversationList';
import { ChatArea } from './components/ChatArea';
import { CustomerProfile } from './components/CustomerProfile';
import { AIAssistantPanel } from './components/AIAssistantPanel';
import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { User, BrainCircuit } from 'lucide-react';

export function Conversations() {
  const convHook = useConversations();
  const [activeRightTab, setActiveRightTab] = useState('profile');

  return (
    <div className="flex h-full relative overflow-hidden bg-bg">
      {/* 1. Thin Folder Rail */}
      <FolderRail 
        activeFolder={convHook.activeFolder} 
        onSelectFolder={convHook.setActiveFolder} 
      />

      {/* 2. Conversation List */}
      <ConversationList 
        conversations={convHook.conversations}
        searchQuery={convHook.searchQuery}
        setSearchQuery={convHook.setSearchQuery}
        selectedId={convHook.selectedConvId}
        onSelect={convHook.setSelectedConvId}
      />

      {/* 3. Main Chat Window */}
      <ChatArea 
        conversation={convHook.activeConversation}
        messages={convHook.activeMessages}
        onSendMessage={convHook.sendMessage}
      />

      {/* 4. Context Panel (Right Sidebar) */}
      {convHook.activeConversation && (
        <div className="w-80 border-l border-border/50 bg-bg/50 backdrop-blur-sm shrink-0 flex flex-col h-full overflow-hidden hidden xl:flex">
          <Tabs.Root value={activeRightTab} onValueChange={setActiveRightTab} className="flex-1 flex flex-col">
            <div className="px-5 pt-5 pb-2 border-b border-border/50">
              <Tabs.List className="flex bg-surface-hover p-1 rounded-xl border border-border/50 shadow-sm overflow-x-auto hide-scrollbar whitespace-nowrap">
                <Tabs.Trigger 
                  value="profile" 
                  className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeRightTab === 'profile' ? 'bg-bg text-text-primary shadow-sm border border-border/50' : 'text-text-secondary hover:text-text-primary'}`}
                >
                  <User className="w-3.5 h-3.5" /> Profile
                </Tabs.Trigger>
                <Tabs.Trigger 
                  value="ai" 
                  className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeRightTab === 'ai' ? 'bg-brand-purple/10 text-brand-purple shadow-sm border border-brand-purple/20' : 'text-text-secondary hover:text-text-primary'}`}
                >
                  <BrainCircuit className="w-3.5 h-3.5" /> AI Assist
                </Tabs.Trigger>
              </Tabs.List>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <Tabs.Content value="profile" className="outline-none">
                <CustomerProfile conv={convHook.activeConversation} />
              </Tabs.Content>
              <Tabs.Content value="ai" className="outline-none">
                <AIAssistantPanel conv={convHook.activeConversation} />
              </Tabs.Content>
            </div>
          </Tabs.Root>
        </div>
      )}
    </div>
  );
}
