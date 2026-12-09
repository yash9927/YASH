import { 
  Factory, 
  Car, 
  Cog, 
  Warehouse, 
  Truck, 
  ShoppingBag, 
  ShoppingCart, 
  HardHat, 
  Building2, 
  Package, 
  Shirt, 
  Utensils, 
  Hotel, 
  Stethoscope, 
  Store, 
  Briefcase 
} from 'lucide-react';

export const industries = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    description: "Production, assembly, machine operation, packaging and plant-support workforce.",
    icon: Factory
  },
  {
    id: "automotive",
    name: "Automotive",
    description: "Assembly line workers, technicians, quality checkers and plant operations staff.",
    icon: Car
  },
  {
    id: "engineering",
    name: "Engineering",
    description: "Skilled operators, maintenance staff, welders, and technical workforce.",
    icon: Cog
  },
  {
    id: "warehousing",
    name: "Warehousing",
    description: "Pickers, packers, loaders, forklift operators and inventory support.",
    icon: Warehouse
  },
  {
    id: "logistics",
    name: "Logistics",
    description: "Material handlers, dispatch support, and supply chain operational staff.",
    icon: Truck
  },
  {
    id: "fmcg",
    name: "FMCG",
    description: "Packaging, sorting, line operations and distribution center workforce.",
    icon: ShoppingBag
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    description: "Fulfillment center staff, sorters, return processing and hub operations.",
    icon: ShoppingCart
  },
  {
    id: "construction",
    name: "Construction",
    description: "General labour, helpers, site support and semi-skilled construction workers.",
    icon: HardHat
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    description: "Project-based workforce, site maintenance, and operational support.",
    icon: Building2
  },
  {
    id: "packaging",
    name: "Packaging",
    description: "Line workers, quality inspectors, and material handling workforce.",
    icon: Package
  },
  {
    id: "textiles",
    name: "Textiles",
    description: "Machine operators, quality checkers, helpers and production staff.",
    icon: Shirt
  },
  {
    id: "food-processing",
    name: "Food Processing",
    description: "Hygiene-compliant workers, line operators, and processing helpers.",
    icon: Utensils
  },
  {
    id: "hospitality",
    name: "Hospitality",
    description: "Housekeeping, F&B support, utility workers, and facility staff.",
    icon: Hotel
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description: "Support staff, ward helpers, maintenance and facility operations.",
    icon: Stethoscope
  },
  {
    id: "retail",
    name: "Retail",
    description: "Store backend support, inventory handlers, and seasonal workforce.",
    icon: Store
  },
  {
    id: "facility-management",
    name: "Facility Management",
    description: "Maintenance crew, housekeeping, security support and utility staff.",
    icon: Briefcase
  }
];
