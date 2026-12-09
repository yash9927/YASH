export const permissionModules = [
  'Dashboard', 'Leads', 'Pipeline', 'Calendar', 'Tasks',
  'Conversations', 'Properties', 'Deals', 'Documents',
  'Reports', 'Analytics', 'AI Assistant', 'Team Management',
  'Settings', 'Billing', 'Audit Logs'
];

export const permissionActions = [
  'View', 'Create', 'Edit', 'Delete', 'Assign', 'Approve', 'Export', 'Share'
];

// Mock matrix state (Module -> Action -> boolean)
export const mockPermissionMatrix: Record<string, Record<string, boolean>> = {};

// Initialize mock matrix randomly but somewhat realistically
permissionModules.forEach(module => {
  mockPermissionMatrix[module] = {};
  permissionActions.forEach(action => {
    // Admins usually have everything, let's just create a generic base for the matrix
    // In a real app this would be tied to the specific role ID
    let hasPerm = true;
    if (['Billing', 'Audit Logs', 'Settings', 'Team Management'].includes(module) && action !== 'View') {
      hasPerm = Math.random() > 0.5;
    }
    if (action === 'Delete' || action === 'Export') {
      hasPerm = Math.random() > 0.3;
    }
    mockPermissionMatrix[module][action] = hasPerm;
  });
});
