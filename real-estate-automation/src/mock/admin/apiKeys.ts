export interface ApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  created: string;
  lastUsed: string;
  status: 'Active' | 'Revoked';
}

export const mockApiKeys: ApiKey[] = [
  {
    id: 'key-01',
    name: 'Zapier Integration',
    keyPrefix: 'rea_prod_8f9a...',
    created: '2023-01-15T10:00:00Z',
    lastUsed: new Date(Date.now() - 3600000).toISOString(),
    status: 'Active'
  },
  {
    id: 'key-02',
    name: 'Custom Mobile App',
    keyPrefix: 'rea_prod_2b4c...',
    created: '2023-05-20T14:30:00Z',
    lastUsed: new Date(Date.now() - 86400000).toISOString(),
    status: 'Active'
  },
  {
    id: 'key-03',
    name: 'Legacy Sync Script',
    keyPrefix: 'rea_test_99xx...',
    created: '2022-11-10T09:00:00Z',
    lastUsed: '2023-12-01T00:00:00Z',
    status: 'Revoked'
  }
];
