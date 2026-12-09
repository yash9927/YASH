import { type Conversation, type Message } from '../../../mock/conversations/conversations';
import { ChatHeader } from './ChatHeader';
import { MessageBubble } from './MessageBubble';
import { MessageComposer } from './MessageComposer';
import { useEffect, useRef } from 'react';

interface ChatAreaProps {
  conversation: Conversation | null;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export function ChatArea({ conversation, messages, onSendMessage }: ChatAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (!conversation) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-bg/50">
        <div className="w-16 h-16 rounded-2xl bg-surface border border-border/50 flex items-center justify-center mb-4 shadow-sm">
          <svg className="w-8 h-8 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h3 className="text-lg font-display font-semibold text-text-primary">Your Messages</h3>
        <p className="text-sm text-text-secondary mt-1">Select a conversation to start chatting.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg/50 relative">
      <ChatHeader conv={conversation} />
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 scroll-smooth"
      >
        <div className="text-center mb-8">
          <span className="px-3 py-1 bg-surface border border-border/50 rounded-full text-[10px] font-bold text-text-secondary uppercase tracking-wider shadow-sm">
            Conversation Started
          </span>
        </div>
        
        {messages.map((msg, idx) => {
          const prevMsg = messages[idx - 1];
          const showAvatar = !prevMsg || prevMsg.senderId !== msg.senderId || prevMsg.type === 'System';
          
          return (
            <MessageBubble 
              key={msg.id} 
              msg={msg} 
              showAvatar={showAvatar} 
            />
          );
        })}
      </div>

      <MessageComposer onSendMessage={onSendMessage} />
    </div>
  );
}
