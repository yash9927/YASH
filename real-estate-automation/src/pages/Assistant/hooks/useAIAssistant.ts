import { useState } from 'react';
import { mockAiChats, type AIChatSession, type AIChatMessage } from '../../../mock/assistant/aiChats';

export function useAIAssistant() {
  const [sessions, setSessions] = useState<AIChatSession[]>(mockAiChats);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(mockAiChats[0].id);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const activeSession = sessions.find(s => s.id === activeSessionId) || null;

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    // If no active session, create one
    let targetSessionId = activeSessionId;
    if (!targetSessionId) {
      const newSession: AIChatSession = {
        id: `chat-${Date.now()}`,
        title: content.slice(0, 20) + '...',
        category: 'Recent',
        updatedAt: new Date().toISOString(),
        messages: []
      };
      setSessions(prev => [newSession, ...prev]);
      targetSessionId = newSession.id;
      setActiveSessionId(targetSessionId);
    }

    const newMessage: AIChatMessage = {
      id: `m-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };

    setSessions(prev => prev.map(s => {
      if (s.id === targetSessionId) {
        return { ...s, messages: [...s.messages, newMessage] };
      }
      return s;
    }));

    setInput('');
    setIsTyping(true);

    // Mock AI Response Streaming effect
    setTimeout(() => {
      const aiMessageId = `m-${Date.now() + 1}`;
      const fullResponse = "I've analyzed your request. Based on the current pipeline, this looks like a strong opportunity. Let me know if you need me to draft an email or schedule a follow-up meeting.";
      
      const newAiMessage: AIChatMessage = {
        id: aiMessageId,
        role: 'assistant',
        content: '', // Start empty for streaming
        timestamp: new Date().toISOString(),
        isStreaming: true
      };

      setSessions(prev => prev.map(s => {
        if (s.id === targetSessionId) {
          return { ...s, messages: [...s.messages, newAiMessage] };
        }
        return s;
      }));

      // Simulate streaming chunks
      let currentLength = 0;
      const interval = setInterval(() => {
        currentLength += 5;
        const currentText = fullResponse.slice(0, currentLength);
        
        setSessions(prev => prev.map(s => {
          if (s.id === targetSessionId) {
            return {
              ...s,
              messages: s.messages.map(m => m.id === aiMessageId ? { ...m, content: currentText } : m)
            };
          }
          return s;
        }));

        if (currentLength >= fullResponse.length) {
          clearInterval(interval);
          setSessions(prev => prev.map(s => {
            if (s.id === targetSessionId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === aiMessageId ? { ...m, isStreaming: false } : m)
              };
            }
            return s;
          }));
          setIsTyping(false);
        }
      }, 50);

    }, 600);
  };

  return {
    sessions,
    activeSessionId,
    setActiveSessionId,
    activeSession,
    input,
    setInput,
    sendMessage,
    isTyping
  };
}
