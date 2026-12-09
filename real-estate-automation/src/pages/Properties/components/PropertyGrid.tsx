import { useProperties } from '../hooks/useProperties';
import { type Property } from '../../../mock/properties/properties';
import { MapPin, BedDouble, Bath, Maximize, Heart, Share2, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function PropertyGrid({ hook }: { hook: ReturnType<typeof useProperties> }) {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
      {hook.properties.map(property => (
        <PropertyCard key={property.id} property={property} onClick={() => navigate(`/app/properties/${property.id}`)} />
      ))}
      {hook.properties.length === 0 && (
        <div className="col-span-full py-20 text-center text-text-secondary">
          No properties found matching your criteria.
        </div>
      )}
    </div>
  );
}

function PropertyCard({ property, onClick }: { property: Property, onClick: () => void }) {
  
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const statusColors = {
    'Available': 'bg-blue-500 text-white',
    'Reserved': 'bg-amber-500 text-white',
    'Sold': 'bg-success text-white',
    'Rented': 'bg-brand-purple text-white',
    'Pending': 'bg-indigo-500 text-white',
    'Inactive': 'bg-text-secondary text-white',
    'Under Construction': 'bg-orange-500 text-white',
  };

  return (
    <div 
      onClick={onClick}
      className="bg-bg border border-border/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.primaryImage} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-md ${statusColors[property.status]}`}>
            {property.status}
          </span>
          {property.isPremium && (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-brand-purple text-white shadow-md">
              Premium
            </span>
          )}
        </div>

        {/* Floating Actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur text-text-secondary hover:text-danger flex items-center justify-center transition-colors" onClick={(e) => { e.stopPropagation(); }}>
            <Heart className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur text-text-secondary hover:text-brand-purple flex items-center justify-center transition-colors" onClick={(e) => { e.stopPropagation(); }}>
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1.5 rounded-lg text-sm font-bold bg-white/90 backdrop-blur text-text-primary shadow-md">
            {formatCurrency(property.price)}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold text-text-primary leading-tight group-hover:text-brand-purple transition-colors line-clamp-1">
            {property.title}
          </h3>
          <button className="text-text-secondary hover:text-brand-purple transition-colors" onClick={(e) => { e.stopPropagation(); }}>
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-text-secondary flex items-center gap-1.5 mb-4 line-clamp-1">
          <MapPin className="w-4 h-4 shrink-0" /> {property.address}, {property.city}
        </p>

        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
          <div className="flex items-center gap-1.5 text-sm font-medium text-text-secondary">
            <BedDouble className="w-4 h-4 text-brand-purple" /> {property.features.bedrooms}
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-text-secondary">
            <Bath className="w-4 h-4 text-blue-500" /> {property.features.bathrooms}
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-text-secondary">
            <Maximize className="w-4 h-4 text-amber-500" /> {property.features.area} sqft
          </div>
        </div>
      </div>
    </div>
  );
}
