import dayjs from 'dayjs';

export interface SavedReport {
  id: string;
  name: string;
  type: string;
  createdBy: string;
  date: string;
  status: 'Ready' | 'Processing' | 'Scheduled';
}

export const mockSavedReports: SavedReport[] = [
  { id: 'r1', name: 'Q2 Executive Summary', type: 'PDF', createdBy: 'Sarah Jenkins', date: dayjs().subtract(2, 'day').toISOString(), status: 'Ready' },
  { id: 'r2', name: 'July Sales Performance', type: 'Excel', createdBy: 'Alex Mercer', date: dayjs().subtract(5, 'day').toISOString(), status: 'Ready' },
  { id: 'r3', name: 'Lead Conversion Q3 Forecast', type: 'Dashboard', createdBy: 'David Chen', date: dayjs().subtract(1, 'hour').toISOString(), status: 'Processing' },
  { id: 'r4', name: 'Weekly Pipeline Health', type: 'PDF', createdBy: 'System', date: dayjs().add(1, 'day').toISOString(), status: 'Scheduled' },
  { id: 'r5', name: 'Agent Leaderboard H1', type: 'Excel', createdBy: 'Emma Watson', date: dayjs().subtract(15, 'day').toISOString(), status: 'Ready' }
];
