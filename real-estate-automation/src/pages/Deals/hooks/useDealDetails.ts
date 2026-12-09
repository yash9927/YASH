import { useState, useEffect } from 'react';
import { type Deal } from '../../../mock/deals/deals';
import { useAppStore } from '../../../store/useAppStore';
import { mockDealTimeline, mockDealInsights } from '../../../mock/deals/dealRelations';

export function useDealDetails(id?: string) {
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    setLoading(true);
    const timer = setTimeout(() => {
      const d = useAppStore.getState().deals.find(p => p.id === id);
      setDeal(d || null);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [id]);

  const timeline = mockDealTimeline.filter(t => t.dealId === id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  const insights = id ? mockDealInsights[id] : null;

  return {
    deal,
    loading,
    timeline,
    insights
  };
}
