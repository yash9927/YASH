export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface AIChatSession {
  id: string;
  title: string;
  category: 'Pinned' | 'Recent' | 'Archived';
  messages: AIChatMessage[];
  updatedAt: string;
}

export const mockAiChats: AIChatSession[] = [
  {
    id: 'chat-1',
    title: 'Highland Estate Strategy',
    category: 'Pinned',
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Summarize the Highland Estate deal and tell me what actions I should take today.',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: 'm2',
        role: 'assistant',
        content: `**Highland Estate Summary**\n\nThis is a high-priority deal currently in the **Negotiation** stage. The client, Summit Group, is looking to close by the end of the month.\n\n### Recommended Actions Today:\n1. **Send revised contract**: They are waiting on the updated terms regarding the inspection clause.\n2. **Call Alex**: Confirm he received the latest floor plans.\n\nWould you like me to draft the email to Summit Group with the contract attached?`,
        timestamp: new Date(Date.now() - 3590000).toISOString()
      }
    ]
  },
  {
    id: 'chat-2',
    title: 'Q3 Revenue Forecast',
    category: 'Pinned',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: 'What does our Q3 revenue forecast look like right now?',
        timestamp: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'm4',
        role: 'assistant',
        content: `Based on your current pipeline, Q3 projected revenue is **$12.5M**, which is **15% higher** than Q2.\n\nHowever, you have $3.2M tied up in deals that have a high risk of slipping into Q4. I recommend focusing on the following deals to secure Q3 numbers:\n\n- **Skyline Penthouse** ($4.5M)\n- **Marina Villa** ($8.2M)`,
        timestamp: new Date(Date.now() - 86300000).toISOString()
      }
    ]
  },
  {
    id: 'chat-3',
    title: 'Lead Follow-ups',
    category: 'Recent',
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
    messages: [
      {
        id: 'm5',
        role: 'user',
        content: 'Find hot leads that I have not contacted in the last 7 days.',
        timestamp: new Date(Date.now() - 172800000).toISOString()
      },
      {
        id: 'm6',
        role: 'assistant',
        content: `I found 3 hot leads that need your attention:\n\n1. **Marcus Holdings**: Last contact 8 days ago.\n2. **Emma Watson**: Last contact 10 days ago. She was very interested in the Downtown Loft.\n3. **Valley Builders LLC**: Waiting on your response regarding Sunnyvale Pre-construction.\n\nWould you like me to draft follow-up emails for these?`,
        timestamp: new Date(Date.now() - 172700000).toISOString()
      }
    ]
  }
];
