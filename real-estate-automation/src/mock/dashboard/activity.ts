export interface Activity {
  id: string;
  type: 'Lead Created' | 'Meeting Scheduled' | 'Email Sent' | 'Call Completed' | 'Task Finished';
  description: string;
  timestamp: string;
  user: string;
}

export const mockActivity: Activity[] = [
  {
    id: "ACT-01",
    type: "Lead Created",
    description: "New lead Michael Chang arrived from Website.",
    timestamp: "10:30 AM",
    user: "System"
  },
  {
    id: "ACT-02",
    type: "Email Sent",
    description: "Sent follow-up email to David Rodriguez.",
    timestamp: "9:45 AM",
    user: "Sarah Jenkins"
  },
  {
    id: "ACT-03",
    type: "Task Finished",
    description: "Reviewed closing documents for Smith property.",
    timestamp: "Yesterday, 4:15 PM",
    user: "Sarah Jenkins"
  },
  {
    id: "ACT-04",
    type: "Meeting Scheduled",
    description: "Property Tour booked with Emma Watson.",
    timestamp: "Yesterday, 2:30 PM",
    user: "AI Assistant"
  }
];
