export interface Meeting {
  id: string;
  title: string;
  time: string;
  duration: string;
  type: 'Video' | 'In-Person' | 'Call';
  attendee: {
    name: string;
    avatar?: string;
  };
}

export const mockCalendar: Meeting[] = [
  {
    id: "M-01",
    title: "Initial Consultation",
    time: "9:00 AM",
    duration: "45m",
    type: "Video",
    attendee: {
      name: "Michael Chang"
    }
  },
  {
    id: "M-02",
    title: "Property Tour: 456 Ocean Ave",
    time: "11:30 AM",
    duration: "1h 30m",
    type: "In-Person",
    attendee: {
      name: "Emma Watson",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    }
  },
  {
    id: "M-03",
    title: "Contract Review",
    time: "2:00 PM",
    duration: "1h",
    type: "Video",
    attendee: {
      name: "David Rodriguez"
    }
  },
  {
    id: "M-04",
    title: "Quick Sync: Closing Details",
    time: "5:00 PM",
    duration: "15m",
    type: "Call",
    attendee: {
      name: "Sophia Lee",
      avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d"
    }
  }
];
