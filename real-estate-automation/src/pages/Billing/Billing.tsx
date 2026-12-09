import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function Billing() {
  return (
    <ContentContainer>
      <PageHeader title="Billing" description="Manage your billing here." />
      <div className="flex items-center justify-center h-64 border border-border/50 border-dashed rounded-xl bg-surface/50 text-text-secondary">
        Billing Placeholder
      </div>
    </ContentContainer>
  );
}
