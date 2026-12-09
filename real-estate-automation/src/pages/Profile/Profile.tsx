import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function Profile() {
  return (
    <ContentContainer>
      <PageHeader title="Profile" description="Manage your profile here." />
      <div className="flex items-center justify-center h-64 border border-border/50 border-dashed rounded-xl bg-surface/50 text-text-secondary">
        Profile Placeholder
      </div>
    </ContentContainer>
  );
}
