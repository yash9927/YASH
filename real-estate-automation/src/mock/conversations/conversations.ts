export type ConversationStatus = 'Online' | 'Offline' | 'Away';
export type MessageStatus = 'Sent' | 'Delivered' | 'Read' | 'Failed';
export type Channel = 'Email' | 'WhatsApp' | 'SMS' | 'Facebook' | 'Instagram' | 'Internal';
export type LeadPriority = 'High' | 'Medium' | 'Low';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  status: MessageStatus;
  type: 'Text' | 'Image' | 'Document' | 'System' | 'Voice';
  fileUrl?: string;
  fileName?: string;
  fileSize?: string;
  duration?: string;
  isOutbound: boolean;
  reactions?: string[];
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  company: string;
  avatar: string;
  status: ConversationStatus;
  channel: Channel;
  propertyInterested: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  leadScore: number;
  priority: LeadPriority;
  isTyping?: boolean;
  isPinned?: boolean;
  tags: string[];
  assignedAgent: string;
  phone: string;
  email: string;
  budget: string;
  timeline: string;
  notes: string;
}

const PAST = (mins: number) => new Date(Date.now() - mins * 60000).toISOString();

export const mockConversations: Conversation[] = [
  {
    id: "conv-001",
    customerId: "cust-1",
    customerName: "Sarah Jenkins",
    company: "Stark Industries",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    status: "Online",
    channel: "WhatsApp",
    propertyInterested: "Skyline Penthouse",
    lastMessage: "Yes, 3 PM tomorrow works perfectly for the viewing.",
    lastMessageTime: PAST(2),
    unreadCount: 2,
    leadScore: 94,
    priority: "High",
    isTyping: true,
    isPinned: true,
    tags: ["Hot Lead", "Penthouse"],
    assignedAgent: "Alex Mercer",
    phone: "+1 (555) 019-2834",
    email: "sarah.j@stark.com",
    budget: "$2.5M - $3M",
    timeline: "ASAP",
    notes: "Very interested in the private terrace."
  },
  {
    id: "conv-002",
    customerId: "cust-2",
    customerName: "Michael Chang",
    company: "Wayne Enterprises",
    avatar: "https://i.pravatar.cc/150?u=michael",
    status: "Offline",
    channel: "Email",
    propertyInterested: "Downtown Commercial Space",
    lastMessage: "Could you send over the floor plans?",
    lastMessageTime: PAST(45),
    unreadCount: 0,
    leadScore: 78,
    priority: "Medium",
    tags: ["Commercial", "Floor Plans Req"],
    assignedAgent: "Alex Mercer",
    phone: "+1 (555) 928-1123",
    email: "m.chang@wayne.com",
    budget: "$1.2M",
    timeline: "3-6 months",
    notes: "Needs space for 50 employees."
  },
  {
    id: "conv-003",
    customerId: "cust-3",
    customerName: "Emma Roberts",
    company: "Globex Corp",
    avatar: "https://i.pravatar.cc/150?u=emma",
    status: "Away",
    channel: "SMS",
    propertyInterested: "Suburban Family Home",
    lastMessage: "I'll discuss it with my husband and get back to you.",
    lastMessageTime: PAST(120),
    unreadCount: 1,
    leadScore: 85,
    priority: "High",
    tags: ["Residential", "Following Up"],
    assignedAgent: "Sarah Connor",
    phone: "+1 (555) 443-9982",
    email: "emma.r@gmail.com",
    budget: "$850k",
    timeline: "1-2 months",
    notes: "Looking for good school districts."
  },
  {
    id: "conv-004",
    customerId: "cust-4",
    customerName: "David Schmidt",
    company: "Acme Corp",
    avatar: "https://i.pravatar.cc/150?u=david",
    status: "Offline",
    channel: "Instagram",
    propertyInterested: "Luxury Villa",
    lastMessage: "Loved the virtual tour!",
    lastMessageTime: PAST(1440),
    unreadCount: 0,
    leadScore: 65,
    priority: "Low",
    tags: ["Virtual Tour"],
    assignedAgent: "Alex Mercer",
    phone: "+1 (555) 221-5543",
    email: "david.s@acme.com",
    budget: "$4M",
    timeline: "Flexible",
    notes: "Passive buyer, likes modern architecture."
  }
];

export const mockMessages: Record<string, Message[]> = {
  "conv-001": [
    {
      id: "msg-1",
      conversationId: "conv-001",
      senderId: "agent-1",
      senderName: "Alex Mercer",
      content: "Hi Sarah! Just following up on the Skyline Penthouse. We have an opening for a viewing tomorrow at 3 PM. Let me know if that works for you.",
      timestamp: PAST(120),
      status: "Read",
      type: "Text",
      isOutbound: true
    },
    {
      id: "msg-2",
      conversationId: "conv-001",
      senderId: "sys",
      senderName: "System",
      content: "Sarah viewed the property brochure.",
      timestamp: PAST(90),
      status: "Delivered",
      type: "System",
      isOutbound: false
    },
    {
      id: "msg-3",
      conversationId: "conv-001",
      senderId: "cust-1",
      senderName: "Sarah Jenkins",
      senderAvatar: "https://i.pravatar.cc/150?u=sarah",
      content: "Could you send me the HOA fee details first?",
      timestamp: PAST(60),
      status: "Delivered",
      type: "Text",
      isOutbound: false
    },
    {
      id: "msg-4",
      conversationId: "conv-001",
      senderId: "agent-1",
      senderName: "Alex Mercer",
      content: "HOA_Details_Skyline.pdf",
      timestamp: PAST(55),
      status: "Read",
      type: "Document",
      fileUrl: "#",
      fileName: "HOA_Details_Skyline.pdf",
      fileSize: "2.4 MB",
      isOutbound: true
    },
    {
      id: "msg-5",
      conversationId: "conv-001",
      senderId: "cust-1",
      senderName: "Sarah Jenkins",
      senderAvatar: "https://i.pravatar.cc/150?u=sarah",
      content: "Looks good. Yes, 3 PM tomorrow works perfectly for the viewing.",
      timestamp: PAST(2),
      status: "Delivered",
      type: "Text",
      isOutbound: false
    }
  ]
};
