import { Input } from '../../../components/ui/input';
import type { LeadStatus, LeadSource } from '../../../lib/types/lead.types';

interface FilterState {
  search: string;
  status: LeadStatus | 'all';
  source: LeadSource | 'all';
}

interface LeadFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const statusOptions: Array<{ value: LeadStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All Statuses' },
  { value: 'new', label: 'New' },
  { value: 'ai_handling', label: 'AI Handling' },
  { value: 'hot', label: 'Hot' },
  { value: 'cold', label: 'Cold' },
  { value: 'booked', label: 'Booked' },
  { value: 'closed_won', label: 'Closed Won' },
  { value: 'closed_lost', label: 'Closed Lost' },
];

const sourceOptions: Array<{ value: LeadSource | 'all'; label: string }> = [
  { value: 'all', label: 'All Sources' },
  { value: 'zillow', label: 'Zillow' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'website', label: 'Website' },
];

export function LeadFilters({ filters, onChange }: LeadFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, search: e.target.value });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, status: e.target.value as LeadStatus | 'all' });
  };

  const handleSourceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, source: e.target.value as LeadSource | 'all' });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Input
        type="text"
        placeholder="Search by name..."
        value={filters.search}
        onChange={handleSearchChange}
        className="sm:w-64"
      />
      <select
        value={filters.status}
        onChange={handleStatusChange}
        className="px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary sm:w-48"
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        value={filters.source}
        onChange={handleSourceChange}
        className="px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary sm:w-48"
      >
        {sourceOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}