export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Meeting Scheduled' | 'Proposal Sent' | 'Negotiation' | 'Won' | 'Lost';
export type LeadPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type PipelineStage = 'Discovery' | 'Demo' | 'Evaluation' | 'Contract' | 'Closed';

export interface Lead {
  id: string;
  avatar?: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  industry: string;
  country: string;
  city: string;
  leadScore: number;
  status: LeadStatus;
  pipelineStage: PipelineStage;
  priority: LeadPriority;
  source: string;
  assignedTo: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdDate: string;
  lastContact: string;
  nextFollowUp: string;
  dealValue: number;
  notes: string;
  tags: string[];
  activityCount: number;
  meetingCount: number;
  emailCount: number;
  callCount: number;
  attachments: number;
}

const firstNames = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Lisa", "Daniel", "Nancy", "Matthew", "Betty", "Anthony", "Margaret", "Mark", "Sandra"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"];
const companies = ["TechCorp", "Global Industries", "Stark Enterprises", "Wayne Corp", "Cyberdyne Systems", "Massive Dynamic", "Hooli", "Pied Piper", "Initech", "Umbrella Corp", "Acme Corp", "Soylent Corp", "InGen", "Omni Consumer Products", "Dunder Mifflin", "Vandelay Industries", "Globex", "Aperture Science", "Black Mesa", "CyberArts"];
const jobTitles = ["CEO", "CTO", "VP of Sales", "Marketing Director", "Lead Engineer", "Product Manager", "Operations Manager", "Founder", "Managing Director", "CFO", "Head of Growth", "Sales Exec", "Account Executive"];
const industries = ["Software", "Real Estate", "Finance", "Healthcare", "Manufacturing", "Retail", "Education", "Consulting", "Logistics", "Media"];
const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan", "Singapore", "Brazil", "Mexico"];
const cities = ["New York", "San Francisco", "London", "Sydney", "Berlin", "Paris", "Tokyo", "Singapore", "Sao Paulo", "Mexico City", "Chicago", "Toronto", "Austin", "Seattle", "Boston"];
const sources = ["Website", "Referral", "LinkedIn", "Conference", "Cold Call", "Email Campaign", "Google Ads", "Facebook Ads", "Direct"];
const agents = [
  { id: "A-1", name: "Sarah Jenkins", avatar: "https://i.pravatar.cc/150?u=1" },
  { id: "A-2", name: "Alex Mercer", avatar: "https://i.pravatar.cc/150?u=2" },
  { id: "A-3", name: "Jordan Smith", avatar: "https://i.pravatar.cc/150?u=3" },
  { id: "A-4", name: "Emma Watson", avatar: "https://i.pravatar.cc/150?u=4" },
  { id: "A-5", name: "David Rodriguez", avatar: "https://i.pravatar.cc/150?u=5" }
];
export const leadStatuses: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Meeting Scheduled', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];
export const leadPriorities: LeadPriority[] = ['Low', 'Medium', 'High', 'Urgent'];
export const pipelineStages: PipelineStage[] = ['Discovery', 'Demo', 'Evaluation', 'Contract', 'Closed'];
const allTags = ["VIP", "Enterprise", "Hot", "Cold", "Tech", "Finance", "SMB", "International", "Urgent", "Needs Follow-up"];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateMockLeads(count: number): Lead[] {
  const leads: Lead[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const firstName = getRandomItem(firstNames);
    const lastName = getRandomItem(lastNames);
    const numTags = getRandomInt(1, 3);
    const tags = [];
    for (let t = 0; t < numTags; t++) {
      tags.push(getRandomItem(allTags));
    }
    
    // random dates within last 90 days
    const createdDate = new Date(now.getTime() - getRandomInt(0, 90 * 24 * 60 * 60 * 1000));
    const lastContact = new Date(createdDate.getTime() + getRandomInt(0, 30 * 24 * 60 * 60 * 1000));
    const nextFollowUp = new Date(lastContact.getTime() + getRandomInt(1, 14 * 24 * 60 * 60 * 1000));

    leads.push({
      id: `L-${2024}-${(i + 1).toString().padStart(4, '0')}`,
      avatar: `https://i.pravatar.cc/150?u=${i + 100}`,
      fullName: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(companies).replace(/\s+/g, '').toLowerCase()}.com`,
      phone: `+1 (${getRandomInt(200, 999)}) ${getRandomInt(100, 999)}-${getRandomInt(1000, 9999)}`,
      company: getRandomItem(companies),
      jobTitle: getRandomItem(jobTitles),
      industry: getRandomItem(industries),
      country: getRandomItem(countries),
      city: getRandomItem(cities),
      leadScore: getRandomInt(10, 99),
      status: leadStatuses[getRandomInt(0, leadStatuses.length - 1)],
      pipelineStage: pipelineStages[getRandomInt(0, pipelineStages.length - 1)],
      priority: leadPriorities[getRandomInt(0, leadPriorities.length - 1)],
      source: getRandomItem(sources),
      assignedTo: getRandomItem(agents),
      createdDate: createdDate.toISOString(),
      lastContact: lastContact.toISOString(),
      nextFollowUp: nextFollowUp.toISOString(),
      dealValue: getRandomInt(5000, 250000),
      notes: "Auto-generated mock lead note. Needs review by assigned agent.",
      tags: [...new Set(tags)], // unique tags
      activityCount: getRandomInt(0, 25),
      meetingCount: getRandomInt(0, 5),
      emailCount: getRandomInt(0, 15),
      callCount: getRandomInt(0, 10),
      attachments: getRandomInt(0, 5)
    });
  }
  
  // Sort by createdDate descending initially
  return leads.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
}

// Generate 250 leads for dense enterprise view
export const mockLeadsData: Lead[] = generateMockLeads(250);
