export interface OrgNode {
  name: string;
  designation: string;
  avatar: string;
  children?: OrgNode[];
}

export const mockOrganizationTree: OrgNode = {
  name: 'Sarah Jenkins',
  designation: 'Senior Sales Director',
  avatar: 'https://i.pravatar.cc/150?u=sarah',
  children: [
    {
      name: 'Alex Mercer',
      designation: 'Real Estate Agent',
      avatar: 'https://i.pravatar.cc/150?u=alex',
      children: [
        {
          name: 'Michael Ross',
          designation: 'Junior Agent',
          avatar: 'https://i.pravatar.cc/150?u=michael'
        }
      ]
    },
    {
      name: 'Emma Watson',
      designation: 'Marketing Manager',
      avatar: 'https://i.pravatar.cc/150?u=emma'
    }
  ]
};

export const mockTeamKPIs = {
  totalMembers: 42,
  activeToday: 38,
  onlineNow: 25,
  departments: 6,
  managers: 8,
  salesAgents: 24,
  newJoinees: 3,
  avgPerformance: 88
};
