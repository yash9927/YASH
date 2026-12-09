import { 
  Users, 
  Factory, 
  PackageSearch, 
  Wrench,
  Cog,
  HardHat, 
  FileSpreadsheet, 
  RefreshCcw, 
  UserCheck 
} from 'lucide-react';

export const services = [
  {
    id: "contract-manpower",
    title: "CONTRACT MANPOWER",
    description: "Flexible manpower deployment for businesses that need dependable workforce capacity without managing every stage of recruitment themselves.",
    icon: Users
  },
  {
    id: "industrial-manpower",
    title: "INDUSTRIAL MANPOWER",
    description: "Workforce support for manufacturing plants, production units, assembly operations and industrial facilities.",
    icon: Factory
  },
  {
    id: "warehouse-logistics",
    title: "WAREHOUSE & LOGISTICS MANPOWER",
    description: "Pickers, packers, loaders, helpers and operational staff for warehouses, distribution centers and logistics operations.",
    icon: PackageSearch
  },
  {
    id: "skilled-workforce",
    title: "SKILLED WORKFORCE",
    description: "Experienced technicians, machine operators, electricians, maintenance workers and other skilled personnel based on operational requirements.",
    icon: Wrench
  },
  {
    id: "semi-skilled-workforce",
    title: "SEMI-SKILLED WORKFORCE",
    description: "Workers with practical experience for production, assembly, packaging, warehouse and operational roles.",
    icon: Cog
  },
  {
    id: "general-workforce",
    title: "GENERAL WORKFORCE",
    description: "Reliable general workforce for material handling, production support, housekeeping, loading, packaging and other operational activities.",
    icon: HardHat
  },
  {
    id: "payroll-attendance",
    title: "PAYROLL & ATTENDANCE SUPPORT",
    description: "Structured coordination for workforce attendance, payroll inputs, employee records and related workforce administration.",
    icon: FileSpreadsheet
  },
  {
    id: "workforce-replacement",
    title: "WORKFORCE REPLACEMENT",
    description: "Replacement coordination to help clients maintain workforce continuity when deployed workers become unavailable.",
    icon: RefreshCcw
  },
  {
    id: "site-supervision",
    title: "SITE SUPERVISION",
    description: "Workforce coordination and supervision support for client locations requiring dedicated operational oversight.",
    icon: UserCheck
  }
];
