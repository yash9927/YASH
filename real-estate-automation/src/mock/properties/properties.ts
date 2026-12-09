import dayjs from 'dayjs';

export type PropertyStatus = 'Available' | 'Reserved' | 'Sold' | 'Rented' | 'Pending' | 'Inactive' | 'Under Construction';
export type PropertyType = 'Villa' | 'Apartment' | 'Penthouse' | 'Townhouse' | 'Commercial' | 'Plot';

export interface PropertyFeatures {
  bedrooms: number;
  bathrooms: number;
  area: number; // sqft
  parking: number;
  kitchen: boolean;
  balcony: boolean;
  swimmingPool: boolean;
  gym: boolean;
  garden: boolean;
  lift: boolean;
  security: boolean;
  powerBackup: boolean;
  internet: boolean;
  airConditioning: boolean;
  petFriendly: boolean;
}

export interface Property {
  id: string;
  title: string;
  mlsId: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  address: string;
  city: string;
  features: PropertyFeatures;
  assignedAgent: string;
  owner: string;
  leadCount: number;
  views: number;
  lastUpdated: string;
  dateAdded: string;
  description: string;
  primaryImage: string;
  isPremium: boolean;
}

export const mockProperties: Property[] = [
  {
    id: 'PROP-001',
    title: 'Skyline Penthouse',
    mlsId: 'MLS-12345',
    type: 'Penthouse',
    status: 'Available',
    price: 4500000,
    address: '100 Skyview Ave, Unit 4501',
    city: 'New York',
    features: {
      bedrooms: 4, bathrooms: 4.5, area: 3200, parking: 2, kitchen: true, balcony: true,
      swimmingPool: false, gym: true, garden: false, lift: true, security: true,
      powerBackup: true, internet: true, airConditioning: true, petFriendly: true
    },
    assignedAgent: 'Sarah Jenkins',
    owner: 'Marcus Holdings',
    leadCount: 12,
    views: 450,
    lastUpdated: dayjs().subtract(2, 'hour').toISOString(),
    dateAdded: dayjs().subtract(15, 'day').toISOString(),
    description: 'Breathtaking 360-degree views of the city skyline. Features a private elevator, chef\'s kitchen, and a massive wrap-around terrace.',
    primaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000',
    isPremium: true
  },
  {
    id: 'PROP-002',
    title: 'Marina Villa',
    mlsId: 'MLS-23456',
    type: 'Villa',
    status: 'Reserved',
    price: 8200000,
    address: '500 Ocean Drive',
    city: 'Miami',
    features: {
      bedrooms: 6, bathrooms: 7, area: 8500, parking: 4, kitchen: true, balcony: true,
      swimmingPool: true, gym: true, garden: true, lift: false, security: true,
      powerBackup: true, internet: true, airConditioning: true, petFriendly: true
    },
    assignedAgent: 'Alex Mercer',
    owner: 'Oceanview Trust',
    leadCount: 4,
    views: 890,
    lastUpdated: dayjs().subtract(1, 'day').toISOString(),
    dateAdded: dayjs().subtract(45, 'day').toISOString(),
    description: 'Ultra-luxury waterfront estate with private dock, infinity pool, and smart home integration throughout.',
    primaryImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000',
    isPremium: true
  },
  {
    id: 'PROP-003',
    title: 'Downtown Loft',
    mlsId: 'MLS-34567',
    type: 'Apartment',
    status: 'Available',
    price: 1250000,
    address: '250 Artist Row, Apt 4B',
    city: 'New York',
    features: {
      bedrooms: 2, bathrooms: 2, area: 1800, parking: 1, kitchen: true, balcony: false,
      swimmingPool: false, gym: true, garden: false, lift: true, security: true,
      powerBackup: false, internet: true, airConditioning: true, petFriendly: true
    },
    assignedAgent: 'Sarah Jenkins',
    owner: 'Emma Watson',
    leadCount: 28,
    views: 1200,
    lastUpdated: dayjs().subtract(5, 'day').toISOString(),
    dateAdded: dayjs().subtract(10, 'day').toISOString(),
    description: 'Authentic industrial loft with exposed brick walls, 15ft ceilings, and original hardwood floors.',
    primaryImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=2000',
    isPremium: false
  },
  {
    id: 'PROP-004',
    title: 'Highland Estate',
    mlsId: 'MLS-45678',
    type: 'Villa',
    status: 'Sold',
    price: 5400000,
    address: '88 Peak View Rd',
    city: 'Los Angeles',
    features: {
      bedrooms: 5, bathrooms: 6, area: 6200, parking: 3, kitchen: true, balcony: true,
      swimmingPool: true, gym: false, garden: true, lift: false, security: true,
      powerBackup: true, internet: true, airConditioning: true, petFriendly: true
    },
    assignedAgent: 'Marketing Team',
    owner: 'Summit Group',
    leadCount: 0,
    views: 3400,
    lastUpdated: dayjs().subtract(1, 'month').toISOString(),
    dateAdded: dayjs().subtract(90, 'day').toISOString(),
    description: 'Modern architectural masterpiece nestled in the hills with panoramic city views.',
    primaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    isPremium: true
  },
  {
    id: 'PROP-005',
    title: 'Sunnyvale Townhouse',
    mlsId: 'MLS-56789',
    type: 'Townhouse',
    status: 'Under Construction',
    price: 850000,
    address: '42 Meadow Lane',
    city: 'San Jose',
    features: {
      bedrooms: 3, bathrooms: 2.5, area: 2100, parking: 2, kitchen: true, balcony: true,
      swimmingPool: false, gym: false, garden: true, lift: false, security: true,
      powerBackup: false, internet: true, airConditioning: true, petFriendly: true
    },
    assignedAgent: 'Alex Mercer',
    owner: 'Valley Builders LLC',
    leadCount: 45,
    views: 650,
    lastUpdated: dayjs().subtract(2, 'day').toISOString(),
    dateAdded: dayjs().subtract(30, 'day').toISOString(),
    description: 'Pre-construction phase. Modern family townhouse in a highly rated school district. Customizable finishes available.',
    primaryImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000',
    isPremium: false
  }
];
