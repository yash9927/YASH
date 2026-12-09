import { useState, useMemo } from 'react';
import { type Property, type PropertyStatus, type PropertyType } from '../../../mock/properties/properties';
import { useAppStore } from '../../../store/useAppStore';

export function useProperties() {
  const properties = useAppStore(state => state.properties);
  const [view, setView] = useState<'grid' | 'table' | 'map'>('grid');
  const [search, setSearch] = useState('');
  const [activeStatus, setActiveStatus] = useState<PropertyStatus | 'All'>('All');
  const [activeType, setActiveType] = useState<PropertyType | 'All'>('All');

  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
      // Search
      if (search && !prop.title.toLowerCase().includes(search.toLowerCase()) && 
          !prop.address.toLowerCase().includes(search.toLowerCase()) &&
          !prop.city.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }

      // Status
      if (activeStatus !== 'All' && prop.status !== activeStatus) return false;

      // Type
      if (activeType !== 'All' && prop.type !== activeType) return false;

      return true;
    });
  }, [properties, search, activeStatus, activeType]);

  return {
    properties: filteredProperties,
    allProperties: properties,
    view, setView,
    search, setSearch,
    activeStatus, setActiveStatus,
    activeType, setActiveType
  };
}
