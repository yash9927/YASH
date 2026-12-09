// Generate mock timeseries data for Recharts
export const mockCPUData = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  usage: Math.floor(Math.random() * 40) + 20
}));

export const mockStorageData = [
  { name: 'Documents', value: 450, color: '#8B5CF6' }, // brand-purple
  { name: 'Database', value: 200, color: '#10B981' }, // success
  { name: 'Images', value: 150, color: '#F59E0B' }, // amber
  { name: 'Backups', value: 80, color: '#3B82F6' } // blue
];

export const mockSystemMetrics = {
  dbStatus: 'Healthy',
  dbLatency: '12ms',
  apiUptime: '99.99%',
  apiErrors: '0.01%',
  queueJobs: 42,
  queueFailed: 0,
  activeUsers: 184,
  totalStorage: '880 GB / 2 TB'
};
