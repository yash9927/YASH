import { useState, useEffect } from 'react';
import { type Property } from '../../../mock/properties/properties';
import { useAppStore } from '../../../store/useAppStore';
import { mockPropertyImages, mockPropertyDocuments, mockPropertyTimeline } from '../../../mock/properties/propertyRelations';

export function usePropertyDetails(id?: string) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    // Simulate network delay for premium loading state feel
    setLoading(true);
    const timer = setTimeout(() => {
      const prop = useAppStore.getState().properties.find(p => p.id === id);
      setProperty(prop || null);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [id]);

  const images = mockPropertyImages.filter(img => img.propertyId === id);
  const documents = mockPropertyDocuments.filter(doc => doc.propertyId === id);
  const timeline = mockPropertyTimeline.filter(t => t.propertyId === id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return {
    property,
    loading,
    images,
    documents,
    timeline
  };
}
