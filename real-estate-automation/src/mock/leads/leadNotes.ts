export interface LeadNote {
  id: string;
  leadId: string;
  author: {
    name: string;
    avatar?: string;
  };
  content: string;
  createdAt: string;
}

export const mockLeadNotes: Record<string, LeadNote[]> = {
  "L-2023-001": [
    {
      id: "N-1",
      leadId: "L-2023-001",
      author: { name: "Sarah Jenkins" },
      content: "Michael is very interested in the downtown commercial spaces. He mentioned they need at least 5000 sqft. Need to follow up with floor plans next week.",
      createdAt: "2023-10-24T10:45:00Z"
    },
    {
      id: "N-2",
      leadId: "L-2023-001",
      author: { name: "AI Assistant", avatar: "https://ui-avatars.com/api/?name=AI&background=7c3aed&color=fff" },
      content: "Lead score increased by 15 points due to recent email engagement.",
      createdAt: "2023-10-23T14:20:00Z"
    }
  ],
  "L-2023-002": [
    {
      id: "N-3",
      leadId: "L-2023-002",
      author: { name: "Alex Mercer", avatar: "https://i.pravatar.cc/150?u=1" },
      content: "Emma is a high priority client. We have a property tour scheduled for Friday. Make sure the brochures are ready.",
      createdAt: "2023-10-25T14:30:00Z"
    }
  ]
};
