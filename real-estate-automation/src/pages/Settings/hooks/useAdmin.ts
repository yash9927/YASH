import { useState } from 'react';
import { mockFeatureFlags, type FeatureFlag } from '../../../mock/admin/featureFlags';
import { mockApiKeys } from '../../../mock/admin/apiKeys';

export type AdminTab = 'dashboard' | 'modules' | 'developer' | 'integrations' | 'security';

export function useAdmin() {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [flags, setFlags] = useState<FeatureFlag[]>(mockFeatureFlags);
  const [keys] = useState(mockApiKeys);

  const toggleFlag = (id: string) => {
    setFlags(prev => prev.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    flags,
    toggleFlag,
    keys
  };
}
