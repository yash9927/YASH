import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function ForgotPassword() {
  return (
    <ContentContainer>
      <PageHeader title="ForgotPassword" description="Manage your forgotpassword here." />
      <div className="flex items-center justify-center h-64 border border-border/50 border-dashed rounded-xl bg-surface/50 text-text-secondary">
        ForgotPassword Placeholder
      </div>
    </ContentContainer>
  );
}
