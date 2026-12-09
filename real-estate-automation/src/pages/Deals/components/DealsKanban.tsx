import { useDeals } from '../hooks/useDeals';
import { dealStages } from '../../../mock/deals/deals';
import { Building2, User, MoreHorizontal, DollarSign } from 'lucide-react';
import dayjs from 'dayjs';

export function DealsKanban({ hook }: { hook: ReturnType<typeof useDeals> }) {
  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('dealId', dealId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, stage: string) => {
    const dealId = e.dataTransfer.getData('dealId');
    if (dealId) {
      hook.moveDeal(dealId, stage as any);
    }
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-6 h-[calc(100vh-280px)] min-h-[500px] snap-x">
      {dealStages.map(stage => {
        const stageDeals = hook.deals.filter(d => d.stage === stage);
        const stageTotal = stageDeals.reduce((acc, curr) => acc + curr.expectedRevenue, 0);

        const formatCurrency = (val: number) => {
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
        };

        return (
          <div 
            key={stage} 
            className="flex-shrink-0 w-[320px] flex flex-col bg-surface/50 border border-border/50 rounded-2xl overflow-hidden snap-center"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage)}
          >
            {/* Column Header */}
            <div className="p-4 bg-surface border-b border-border/50">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-text-primary">{stage}</h3>
                <span className="text-xs font-bold bg-bg px-2 py-1 rounded-md text-text-secondary border border-border/50 shadow-sm">{stageDeals.length}</span>
              </div>
              <p className="text-xs font-semibold text-brand-purple">{formatCurrency(stageTotal)}</p>
            </div>

            {/* Column Body */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3">
              {stageDeals.map(deal => (
                <div 
                  key={deal.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, deal.id)}
                  onClick={() => hook.setSelectedDealId(deal.id)}
                  className="bg-bg border border-border/50 rounded-xl p-4 shadow-sm cursor-grab active:cursor-grabbing hover:border-brand-purple/50 hover:shadow-md transition-all group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-sm text-text-primary leading-tight group-hover:text-brand-purple transition-colors">{deal.name}</h4>
                    <button className="text-text-secondary hover:text-brand-purple">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-lg font-display font-bold text-text-primary mb-3 flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-brand-purple" />
                    {new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(deal.expectedRevenue)}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <User className="w-3.5 h-3.5 text-blue-500" />
                      <span className="truncate">{deal.clientName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <Building2 className="w-3.5 h-3.5 text-amber-500" />
                      <span className="truncate">{deal.propertyName}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div className="flex items-center gap-1.5">
                      <img src={`https://i.pravatar.cc/150?u=${deal.assignedAgent}`} alt={deal.assignedAgent} className="w-6 h-6 rounded-full border border-border/50" title={deal.assignedAgent} />
                    </div>
                    <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                      {dayjs(deal.closingDate).format('MMM D')}
                    </span>
                  </div>
                </div>
              ))}
              
              {stageDeals.length === 0 && (
                <div className="h-full min-h-[100px] flex items-center justify-center border-2 border-dashed border-border/50 rounded-xl text-text-secondary/50 text-xs font-medium">
                  Drop deals here
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
