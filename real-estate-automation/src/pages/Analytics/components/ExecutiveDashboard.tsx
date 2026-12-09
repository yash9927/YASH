import { ChartCard } from './ChartCard';
import { RevenueTrendChart } from './charts/RevenueTrendChart';
import { SalesFunnelChart } from './charts/SalesFunnelChart';
import { AgentPerformanceChart } from './charts/AgentPerformanceChart';
import { PropertyDistributionChart } from './charts/PropertyDistributionChart';

export function ExecutiveDashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
      <ChartCard title="Revenue Trend vs Target" subtitle="Monthly Recurring Revenue" className="xl:col-span-2">
        <RevenueTrendChart />
      </ChartCard>

      <ChartCard title="Sales Funnel" subtitle="Lead to Close Conversion">
        <SalesFunnelChart />
      </ChartCard>

      <ChartCard title="Agent Performance" subtitle="Active vs Closed Deals" className="xl:col-span-2">
        <AgentPerformanceChart />
      </ChartCard>

      <ChartCard title="Property Distribution" subtitle="Inventory by Category">
        <PropertyDistributionChart />
      </ChartCard>
    </div>
  );
}
