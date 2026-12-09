import { useAIAssistant } from './hooks/useAIAssistant';
import { AssistantHeader } from './components/AssistantHeader';
import { ChatSidebar } from './components/ChatSidebar';
import { AIChatWorkspace } from './components/AIChatWorkspace';
import { InsightPanel } from './components/InsightPanel';

export function AIAssistant() {
  const hook = useAIAssistant();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative overflow-hidden">
      <AssistantHeader />
      
      <div className="flex-1 flex gap-6 overflow-hidden bg-surface border border-border/50 rounded-[24px] shadow-sm">
        
        {/* Left Column: History */}
        <ChatSidebar hook={hook} />

        {/* Center Column: Chat Interface */}
        <AIChatWorkspace hook={hook} />

        {/* Right Column: Insights Panel */}
        <InsightPanel />

      </div>
    </div>
  );
}
