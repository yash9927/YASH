import { useState, useMemo } from 'react';
import { type Deal, type DealStage } from '../../../mock/deals/deals';
import { useAppStore } from '../../../store/useAppStore';

export function useDeals() {
  const deals = useAppStore(state => state.deals);
  const updateDeal = useAppStore(state => state.updateDeal);
  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [search, setSearch] = useState('');
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  const filteredDeals = useMemo(() => {
    return deals.filter(deal => {
      if (search && !deal.name.toLowerCase().includes(search.toLowerCase()) && 
          !deal.clientName.toLowerCase().includes(search.toLowerCase()) &&
          !deal.propertyName.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [deals, search]);

  const moveDeal = (dealId: string, newStage: DealStage) => {
    updateDeal(dealId, { stage: newStage });
  };

  return {
    deals: filteredDeals,
    allDeals: deals,
    view, setView,
    search, setSearch,
    selectedDealId, setSelectedDealId,
    moveDeal
  };
}
