import { useState, useMemo } from 'react';
import { mockConversations, mockMessages, type Conversation, type Message } from '../../../mock/conversations/conversations';

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeFolder, setActiveFolder] = useState('Inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConvId, setSelectedConvId] = useState<string | null>(mockConversations[0]?.id || null);
  
  // All messages store
  const [messagesStore, setMessagesStore] = useState<Record<string, Message[]>>(mockMessages);

  // Filter conversations
  const filteredConversations = useMemo(() => {
    let result = conversations;
    
    if (activeFolder === 'Unread') {
      result = result.filter(c => c.unreadCount > 0);
    } else if (activeFolder !== 'Inbox' && activeFolder !== 'Assigned') {
      // Channel filters (WhatsApp, Email, etc.)
      result = result.filter(c => c.channel === activeFolder);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.customerName.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.propertyInterested.toLowerCase().includes(q)
      );
    }

    return result;
  }, [conversations, activeFolder, searchQuery]);

  const activeConversation = useMemo(() => {
    return conversations.find(c => c.id === selectedConvId) || null;
  }, [conversations, selectedConvId]);

  const activeMessages = useMemo(() => {
    if (!selectedConvId) return [];
    return messagesStore[selectedConvId] || [];
  }, [messagesStore, selectedConvId]);

  const sendMessage = (content: string, type: Message['type'] = 'Text', attachments?: { url: string, name: string, size: string }) => {
    if (!selectedConvId) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId: selectedConvId,
      senderId: 'agent-me',
      senderName: 'Me',
      content,
      timestamp: new Date().toISOString(),
      status: 'Sent',
      type,
      isOutbound: true,
      fileUrl: attachments?.url,
      fileName: attachments?.name,
      fileSize: attachments?.size
    };

    setMessagesStore(prev => ({
      ...prev,
      [selectedConvId]: [...(prev[selectedConvId] || []), newMessage]
    }));

    // Update conversation last message
    setConversations(prev => prev.map(c => 
      c.id === selectedConvId ? { 
        ...c, 
        lastMessage: content.substring(0, 50), 
        lastMessageTime: newMessage.timestamp,
        status: 'Online' 
      } : c
    ));
  };

  return {
    conversations: filteredConversations,
    activeFolder,
    setActiveFolder,
    searchQuery,
    setSearchQuery,
    selectedConvId,
    setSelectedConvId,
    activeConversation,
    activeMessages,
    sendMessage
  };
}
