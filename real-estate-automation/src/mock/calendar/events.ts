import dayjs from 'dayjs';

export type EventType = 'Visit' | 'Call' | 'Demo' | 'Internal';

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: EventType;
  customer?: string;
  property?: string;
  agent: string;
  description?: string;
  location?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

const currentWeekStart = dayjs().startOf('week'); // Sunday

// Helper to easily create dates for this week
const createDate = (dayOffset: number, hours: number, minutes: number = 0) => {
  return currentWeekStart
    .add(dayOffset, 'day')
    .hour(hours)
    .minute(minutes)
    .second(0)
    .millisecond(0)
    .toDate();
};

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Penthouse Viewing',
    start: createDate(1, 10, 0), // Monday 10:00 AM
    end: createDate(1, 11, 30),  // Monday 11:30 AM
    type: 'Visit',
    customer: 'Sarah Jenkins',
    property: 'Skyline Penthouse',
    agent: 'Alex Mercer',
    description: 'Initial walkthrough of the Skyline Penthouse.',
    location: '1200 Skyline Blvd, NY',
    status: 'Confirmed'
  },
  {
    id: 'evt-2',
    title: 'Team Sync',
    start: createDate(1, 13, 0),
    end: createDate(1, 14, 0),
    type: 'Internal',
    agent: 'Alex Mercer',
    description: 'Weekly sales pipeline review.',
    status: 'Confirmed'
  },
  {
    id: 'evt-3',
    title: 'Discovery Call: Wayne Enterprises',
    start: createDate(2, 9, 30), // Tuesday 9:30 AM
    end: createDate(2, 10, 15),
    type: 'Call',
    customer: 'Michael Chang',
    agent: 'Alex Mercer',
    status: 'Pending'
  },
  {
    id: 'evt-4',
    title: 'Virtual Demo',
    start: createDate(3, 14, 0), // Wed 2 PM
    end: createDate(3, 15, 0),
    type: 'Demo',
    customer: 'Emma Roberts',
    property: 'Suburban Family Home',
    agent: 'Sarah Connor',
    status: 'Confirmed'
  },
  {
    id: 'evt-5',
    title: 'Follow-up Call',
    start: createDate(4, 11, 0), // Thursday 11 AM
    end: createDate(4, 11, 30),
    type: 'Call',
    customer: 'David Schmidt',
    agent: 'Alex Mercer',
    status: 'Pending'
  },
  {
    id: 'evt-6',
    title: 'Commercial Space Tour',
    start: createDate(5, 10, 0), // Friday 10 AM
    end: createDate(5, 12, 0),
    type: 'Visit',
    customer: 'Michael Chang',
    property: 'Downtown Commercial Space',
    agent: 'Alex Mercer',
    status: 'Confirmed'
  }
];
