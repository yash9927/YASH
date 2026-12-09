export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Meeting Scheduled' | 'Negotiation' | 'Won' | 'Lost';
export type LeadPriority = 'High' | 'Medium' | 'Low';

export interface Lead {
  id: string;
  name: string;
  avatar?: string;
  company: string;
  email: string;
  phone: string;
  status: LeadStatus;
  priority: LeadPriority;
  source: string;
  assignedAgent: string;
  lastActivity: string;
}

export const mockLeads: Lead[] = [
  {
    id: "L-1001",
    name: "Michael Chang",
    company: "Nexus Tech",
    email: "m.chang@nexustech.io",
    phone: "+1 (555) 123-4567",
    status: "New",
    priority: "High",
    source: "Website",
    assignedAgent: "Sarah J.",
    lastActivity: "2 mins ago"
  },
  {
    id: "L-1002",
    name: "Emma Watson",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    company: "Vanguard Partners",
    email: "emma@vanguard.com",
    phone: "+1 (555) 987-6543",
    status: "Meeting Scheduled",
    priority: "High",
    source: "Referral",
    assignedAgent: "Sarah J.",
    lastActivity: "1 hour ago"
  },
  {
    id: "L-1003",
    name: "David Rodriguez",
    company: "Rodriguez Group",
    email: "david@rodriguezgroup.com",
    phone: "+1 (555) 456-7890",
    status: "Qualified",
    priority: "Medium",
    source: "Zillow",
    assignedAgent: "Alex M.",
    lastActivity: "3 hours ago"
  },
  {
    id: "L-1004",
    name: "Sophia Lee",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    company: "Lee Investments",
    email: "sophia@leeinvest.com",
    phone: "+1 (555) 321-0987",
    status: "Negotiation",
    priority: "High",
    source: "Direct",
    assignedAgent: "Sarah J.",
    lastActivity: "Yesterday"
  },
  {
    id: "L-1005",
    name: "James Wilson",
    company: "Wilson & Co",
    email: "james.w@wilsonco.com",
    phone: "+1 (555) 789-0123",
    status: "Contacted",
    priority: "Low",
    source: "Facebook Ads",
    assignedAgent: "Alex M.",
    lastActivity: "2 days ago"
  }
];
