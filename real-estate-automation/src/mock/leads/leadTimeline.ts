export interface LeadTimelineEvent {
  id: string;
  leadId: string;
  type: 'StatusChange' | 'NoteAdded' | 'EmailSent' | 'Call' | 'Meeting' | 'TaskCompleted';
  title: string;
  description?: string;
  timestamp: string;
  actor: string;
}

export const mockLeadTimeline: Record<string, LeadTimelineEvent[]> = {
  "L-2023-001": [
    {
      id: "TL-1",
      leadId: "L-2023-001",
      type: "NoteAdded",
      title: "Note Added",
      description: "Sarah Jenkins added a note regarding commercial spaces.",
      timestamp: "2023-10-24T10:45:00Z",
      actor: "Sarah Jenkins"
    },
    {
      id: "TL-2",
      leadId: "L-2023-001",
      type: "StatusChange",
      title: "Status Changed to Qualified",
      timestamp: "2023-10-23T15:00:00Z",
      actor: "Sarah Jenkins"
    },
    {
      id: "TL-3",
      leadId: "L-2023-001",
      type: "EmailSent",
      title: "Follow-up Email Sent",
      description: "Subject: Commercial Property Listings Downtown",
      timestamp: "2023-10-21T09:30:00Z",
      actor: "AI Assistant"
    },
    {
      id: "TL-4",
      leadId: "L-2023-001",
      type: "StatusChange",
      title: "Lead Created",
      timestamp: "2023-10-20T09:00:00Z",
      actor: "System"
    }
  ]
};
