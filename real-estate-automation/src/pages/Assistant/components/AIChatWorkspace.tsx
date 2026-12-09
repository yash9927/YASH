import { useEffect, useRef } from 'react';
import { useAIAssistant } from '../hooks/useAIAssistant';
import { MessageBubble } from './MessageBubble';
import { PromptCards } from './PromptCards';
import { ChatInput } from './ChatInput';

export function AIChatWorkspace({ hook }: { hook: ReturnType<typeof useAIAssistant> }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [hook.activeSession?.messages]);

  return (
    <div className="flex-1 flex flex-col h-full bg-bg relative">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar scroll-smooth"
      >
        {!hook.activeSession || hook.activeSession.messages.length === 0 ? (
          <PromptCards hook={hook} />
        ) : (
          <div className="max-w-4xl mx-auto space-y-6 pb-4">
            {hook.activeSession.messages.map(msg => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </div>
        )}
      </div>

      <ChatInput hook={hook} />
    </div>
  );
}
