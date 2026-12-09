export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  isCompleted: boolean;
}

export const mockTasks: Task[] = [
  {
    id: "T-01",
    title: "Send proposal to Emma Watson",
    dueDate: "Today, 2:00 PM",
    priority: "High",
    isCompleted: false
  },
  {
    id: "T-02",
    title: "Follow up with Michael Chang",
    dueDate: "Today, 4:30 PM",
    priority: "Medium",
    isCompleted: false
  },
  {
    id: "T-03",
    title: "Prepare market analysis for 123 Main St",
    dueDate: "Tomorrow, 10:00 AM",
    priority: "High",
    isCompleted: false
  },
  {
    id: "T-04",
    title: "Review closing documents for Smith property",
    dueDate: "Tomorrow, 3:00 PM",
    priority: "Medium",
    isCompleted: true
  }
];
