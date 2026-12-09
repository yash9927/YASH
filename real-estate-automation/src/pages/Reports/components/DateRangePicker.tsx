
import { Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import type { DateRange } from '../../../mock/reports/types';

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const ranges: DateRange[] = [
  'Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days', 
  'This Month', 'Last Month', 'This Quarter', 'This Year'
];

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  return (
    <div className="relative group">
      <div className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
        <CalendarIcon className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors" />
        <select 
          value={value}
          onChange={(e) => onChange(e.target.value as DateRange)}
          className="bg-transparent border-none text-sm font-medium text-text-primary outline-none cursor-pointer appearance-none pr-6"
        >
          {ranges.map(range => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-text-secondary absolute right-3 pointer-events-none" />
      </div>
    </div>
  );
}
