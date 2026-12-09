export interface LeadActivity {
  id: string;
  leadId: string;
  type: 'Email' | 'Call' | 'Meeting';
  summary: string;
  timestamp: string;
  actor: string;
  metadata?: Record<string, any>;
}

export const mockLeadActivities: Record<string, LeadActivity[]> = {
  "L-2023-001": [
    {
      id: "ACT-1",
      leadId: "L-2023-001",
      type: "Email",
      summary: "Sent proposal draft for review",
      timestamp: "2023-10-24T09:30:00Z",
      actor: "Sarah Jenkins",
      metadata: { status: "Opened", opens: 2 }
    },
    {
      id: "ACT-2",
      leadId: "L-2023-001",
      type: "Call",
      summary: "Discussed budget and timeline",
      timestamp: "2023-10-22T14:15:00Z",
      actor: "Sarah Jenkins",
      metadata: { duration: "14m 30s", outcome: "Positive" }
    }
  ]
};
