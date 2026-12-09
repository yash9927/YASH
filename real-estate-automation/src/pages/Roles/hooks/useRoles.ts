import { useState } from 'react';
import { mockRoles, type Role } from '../../../mock/roles/roles';
import { mockPermissionMatrix, permissionModules, permissionActions } from '../../../mock/roles/permissions';

export function useRoles() {
  const [roles] = useState<Role[]>(mockRoles);
  const [selectedRoleId, setSelectedRoleId] = useState<string>(mockRoles[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // Create a deep copy of the mock matrix for local state manipulation
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>(
    JSON.parse(JSON.stringify(mockPermissionMatrix))
  );

  const selectedRole = roles.find(r => r.id === selectedRoleId) || roles[0];
  const filteredRoles = roles.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const togglePermission = (module: string, action: string) => {
    setPermissions(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module][action]
      }
    }));
  };

  const toggleAllInModule = (module: string, state: boolean) => {
    setPermissions(prev => {
      const newModuleState = { ...prev[module] };
      permissionActions.forEach(action => {
        newModuleState[action] = state;
      });
      return { ...prev, [module]: newModuleState };
    });
  };

  return {
    roles: filteredRoles,
    selectedRole,
    setSelectedRoleId,
    searchQuery,
    setSearchQuery,
    isCreateModalOpen,
    setIsCreateModalOpen,
    permissions,
    togglePermission,
    toggleAllInModule,
    permissionModules,
    permissionActions
  };
}
