import { useState, useEffect } from 'react';
import { mockEmployees, type Employee } from '../../../mock/team/employees';

export function useEmployee(employeeId: string | null) {
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (employeeId) {
      const found = mockEmployees.find(e => e.id === employeeId);
      setEmployee(found || null);
    } else {
      setEmployee(null);
    }
  }, [employeeId]);

  return { employee };
}
