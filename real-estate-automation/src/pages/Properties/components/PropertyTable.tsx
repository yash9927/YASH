import { useProperties } from '../hooks/useProperties';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

export function PropertyTable({ hook }: { hook: ReturnType<typeof useProperties> }) {
  const navigate = useNavigate();

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const statusColors = {
    'Available': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Reserved': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    'Sold': 'bg-success/10 text-success border-success/20',
    'Rented': 'bg-brand-purple/10 text-brand-purple border-brand-purple/20',
    'Pending': 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
    'Inactive': 'bg-surface text-text-secondary border-border/50',
    'Under Construction': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  };

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] shadow-soft overflow-hidden flex flex-col h-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="border-b border-border/50 bg-bg/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Property</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Price</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Beds/Baths</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Agent</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.properties.map(property => (
              <tr 
                key={property.id} 
                onClick={() => navigate(`/app/properties/${property.id}`)}
                className="hover:bg-surface-hover transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={property.primaryImage} alt={property.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-text-primary group-hover:text-brand-purple transition-colors">{property.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {property.city}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${statusColors[property.status]}`}>
                    {property.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-text-primary">
                    {formatCurrency(property.price)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-secondary font-medium">
                    {property.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-secondary">
                    {property.features.bedrooms} BD / {property.features.bathrooms} BA
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-primary font-medium">
                    {property.assignedAgent}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-text-secondary">
                    {dayjs(property.dateAdded).format('MMM D, YYYY')}
                  </span>
                </td>
              </tr>
            ))}
            
            {hook.properties.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-text-secondary">
                  No properties found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
