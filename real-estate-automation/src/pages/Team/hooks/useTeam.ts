import { useState } from 'react';
import { mockEmployees } from '../../../mock/team/employees';

export type TeamViewMode = 'table' | 'grid' | 'org';

export function useTeam() {
  const [viewMode, setViewMode] = useState<TeamViewMode>('table');
  const [employees, _setEmployees] = useState(mockEmployees);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    viewMode,
    setViewMode,
    employees: filteredEmployees,
    searchQuery,
    setSearchQuery,
    isAddMemberOpen,
    setIsAddMemberOpen,
    selectedEmployeeId,
    setSelectedEmployeeId
  };
}
