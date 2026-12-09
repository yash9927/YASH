import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function Automations() {
  return (
    <ContentContainer>
      <PageHeader title="Automations" description="Manage your automations here." />
      <div className="flex items-center justify-center h-64 border border-border/50 border-dashed rounded-xl bg-surface/50 text-text-secondary">
        Automations Placeholder
      </div>
    </ContentContainer>
  );
}
