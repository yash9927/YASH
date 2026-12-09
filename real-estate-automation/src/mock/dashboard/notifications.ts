export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isUnread: boolean;
  type: 'Alert' | 'Insight' | 'System';
}

export const mockNotifications: Notification[] = [
  {
    id: "N-01",
    title: "Hot Lead Detected",
    message: "AI detected strong buying signals from Michael Chang based on recent email interactions.",
    time: "10 mins ago",
    isUnread: true,
    type: "Insight"
  },
  {
    id: "N-02",
    title: "Meeting Reminder",
    message: "Property Tour with Emma Watson starts in 30 minutes.",
    time: "30 mins ago",
    isUnread: true,
    type: "Alert"
  },
  {
    id: "N-03",
    title: "Weekly Report Ready",
    message: "Your weekly performance report for Oct 1st - Oct 7th is now available.",
    time: "2 hours ago",
    isUnread: false,
    type: "System"
  }
];

export const mockAIInsights = [
  {
    id: "AI-1",
    message: "AI detected 5 hot leads exhibiting high engagement.",
    action: "Review Leads",
    isUrgent: true
  },
  {
    id: "AI-2",
    message: "Call John within 20 minutes to maximize conversion probability.",
    action: "Call Now",
    isUrgent: true
  },
  {
    id: "AI-3",
    message: "3 clients opened your recent property alert emails.",
    action: "View Analytics",
    isUrgent: false
  },
  {
    id: "AI-4",
    message: "Revenue is projected to increase by 18% this month.",
    action: "See Forecast",
    isUrgent: false
  }
];
