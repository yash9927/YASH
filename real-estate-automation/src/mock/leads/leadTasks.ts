export interface LeadTask {
  id: string;
  leadId: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  isCompleted: boolean;
  assignedTo: string;
}

export const mockLeadTasks: Record<string, LeadTask[]> = {
  "L-2023-001": [
    {
      id: "TSK-1",
      leadId: "L-2023-001",
      title: "Send commercial floor plans",
      priority: "High",
      dueDate: "2023-10-27T17:00:00Z",
      isCompleted: false,
      assignedTo: "Sarah Jenkins"
    },
    {
      id: "TSK-2",
      leadId: "L-2023-001",
      title: "Call to confirm requirements",
      priority: "Medium",
      dueDate: "2023-10-25T10:00:00Z",
      isCompleted: true,
      assignedTo: "Sarah Jenkins"
    }
  ]
};
