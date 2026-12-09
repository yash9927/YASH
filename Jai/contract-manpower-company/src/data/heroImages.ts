export interface HeroImage {
  id: number;
  src: string;
  alt: string;
  label: string;
  desktopPosition: string;
  mobilePosition: string;
  origin: string;
  motion: {
    scale: number[];
    x: number[];
    y: number[];
  };
}

export const heroImages: HeroImage[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80',
    alt: 'Industrial factory workers on production floor',
    label: 'INDUSTRIAL WORKFORCE',
    desktopPosition: 'center center',
    mobilePosition: '60% center',
    origin: 'origin-center',
    motion: {
      scale: [1.02, 1.06],
      x: [0, 0],
      y: [0, 0],
    },
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80',
    alt: 'Warehouse team managing inventory',
    label: 'WAREHOUSE OPERATIONS',
    desktopPosition: '60% center',
    mobilePosition: '70% center',
    origin: 'origin-[60%_50%]',
    motion: {
      scale: [1.04, 1],
      x: [-8, 8],
      y: [0, 0],
    },
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=2000&q=80',
    alt: 'Logistics workers operating equipment',
    label: 'LOGISTICS & SUPPLY',
    desktopPosition: 'center 40%',
    mobilePosition: '50% center',
    origin: 'origin-[50%_40%]',
    motion: {
      scale: [1, 1.05],
      x: [0, 0],
      y: [6, -6],
    },
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=2000&q=80',
    alt: 'Manufacturing team assembling products',
    label: 'MANUFACTURING TEAMS',
    desktopPosition: '40% center',
    mobilePosition: '30% center',
    origin: 'origin-[40%_50%]',
    motion: {
      scale: [1.05, 1],
      x: [8, -8],
      y: [0, 0],
    },
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1574689211272-bc14e289e223?auto=format&fit=crop&w=2000&q=80',
    alt: 'Industrial supervisor managing team',
    label: 'MANAGED MANPOWER',
    desktopPosition: 'center top',
    mobilePosition: 'center 20%',
    origin: 'origin-top',
    motion: {
      scale: [1.02, 1.05],
      x: [0, 0],
      y: [-6, 6],
    },
  },
];
