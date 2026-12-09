import { useEffect, useRef } from 'react';
import { Bot, User } from 'lucide-react';
import type { Message } from '../../../lib/types/lead.types';

interface ChatThreadProps {
  messages: Message[];
}

function formatTime(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function formatDate(timestamp: string): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }
}

export function ChatThread({ messages }: ChatThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary">
        No messages yet
      </div>
    );
  }

  let currentDate = '';

  return (
    <div className="flex flex-col space-y-4 p-4 overflow-y-auto max-h-[500px]">
      {messages.map((message, _index) => {
        const messageDate = formatDate(message.timestamp);
        const showDate = messageDate !== currentDate;
        if (showDate) currentDate = messageDate;

        const isAgent = message.sender === 'agent';
        const isAI = message.sender === 'ai';
        const isLead = message.sender === 'lead';

        return (
          <div key={message.id}>
            {showDate && (
              <div className="text-center text-xs text-text-secondary my-2">
                {messageDate}
              </div>
            )}
            <div className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${isAgent ? 'items-end' : 'items-start'} flex flex-col`}>
                {!isAgent && (
                  <div className="flex items-center gap-1 mb-1 ml-1">
                    {isAI && <Bot className="w-3 h-3 text-text-secondary" />}
                    {isLead && <User className="w-3 h-3 text-text-secondary" />}
                    <span className="text-xs text-text-secondary">
                      {isAI ? 'AI Assistant' : 'Lead'}
                    </span>
                  </div>
                )}
                <div
                  className={`
                    px-4 py-2 rounded-lg break-words
                    ${isAgent 
                      ? 'bg-primary text-bg' 
                      : 'bg-surface-hover text-text-primary border border-border'
                    }
                  `}
                >
                  {message.content}
                </div>
                <span className="text-xs text-text-secondary mt-1">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}