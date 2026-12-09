import { useState } from 'react';
import { mockSavedReports } from '../../../mock/analytics/reports';

export function useAnalytics() {
  const [dateRange, setDateRange] = useState('This Quarter');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [reports] = useState(mockSavedReports);

  return {
    dateRange,
    setDateRange,
    isExportOpen,
    setIsExportOpen,
    reports
  };
}
