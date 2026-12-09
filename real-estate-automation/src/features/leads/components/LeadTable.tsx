import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table';
import { LeadStatusBadge } from './LeadStatusBadge';
import type { Lead } from '../../../lib/types/lead.types';

interface LeadTableProps {
  leads: Lead[];
}

function formatRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString();
}

function getSourceLabel(source: string): string {
  const map: Record<string, string> = {
    zillow: 'Zillow',
    facebook: 'Facebook',
    website: 'Website',
  };
  return map[source] || source;
}

export function LeadTable({ leads }: LeadTableProps) {
  const navigate = useNavigate();

  if (leads.length === 0) {
    return (
      <div className="text-center py-12 text-text-secondary">
        No leads found matching your filters.
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Last Activity</TableHead>
              <TableHead>Assigned Agent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow
                key={lead.id}
                className="cursor-pointer hover:bg-surface-hover"
                onClick={() => navigate(`/app/leads/${lead.id}`)}
              >
                <TableCell className="font-medium text-text-primary">
                  {lead.name}
                </TableCell>
                <TableCell className="text-text-secondary">
                  {getSourceLabel(lead.source)}
                </TableCell>
                <TableCell>
                  <LeadStatusBadge status={lead.status} />
                </TableCell>
                <TableCell className="text-right text-text-secondary">
                  {formatRelativeTime(lead.lastActivityAt)}
                </TableCell>
                <TableCell className="text-text-secondary">
                  {lead.assignedAgent}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="bg-surface border border-border rounded-lg p-4 cursor-pointer hover:bg-surface-hover"
            onClick={() => navigate(`/app/leads/${lead.id}`)}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium text-text-primary">{lead.name}</span>
              <LeadStatusBadge status={lead.status} />
            </div>
            <div className="text-sm text-text-secondary space-y-1">
              <div>Source: {getSourceLabel(lead.source)}</div>
              <div>Last activity: {formatRelativeTime(lead.lastActivityAt)}</div>
              <div>Agent: {lead.assignedAgent}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}