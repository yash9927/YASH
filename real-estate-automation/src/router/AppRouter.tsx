import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Pages
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Leads } from '../pages/Leads/Leads';
import { LeadDetailPage as LeadDetails } from '../pages/Leads/LeadDetails';
import { Pipeline } from '../pages/Pipeline/Pipeline';
import { Conversations } from '../pages/Conversations/Conversations';
import { Calendar } from '../pages/Calendar/Calendar';
import { AutomationsCenter } from '../pages/Automations/AutomationsCenter';
import { AutomationBuilder } from '../pages/Automations/AutomationBuilder';
import { AutomationRuns } from '../pages/Automations/AutomationRuns';
import { AutomationWorkflows } from '../pages/Automations/AutomationWorkflows';
import { AutomationTemplates } from '../pages/Automations/AutomationTemplates';
import { AutomationSettingsPage } from '../pages/Automations/AutomationSettings';
import { IntegrationsCenter } from '../pages/Integrations/IntegrationsCenter';
import { IntegrationDetails } from '../pages/Integrations/IntegrationDetails';
import { Analytics } from '../pages/Analytics/Analytics';
import { ReportsDashboard } from '../pages/Reports/ReportsDashboard';
import { AnalyticsExplorer } from '../pages/Reports/AnalyticsExplorer';
import { ReportBuilder } from '../pages/Reports/ReportBuilder';
import { SavedReports } from '../pages/Reports/SavedReports';
import { ReportDetails } from '../pages/Reports/ReportDetails';
import { MarketingOverview } from '../pages/Marketing/MarketingOverview';
import { LeadSources } from '../pages/Marketing/LeadSources';
import { SourceDetails } from '../pages/Marketing/SourceDetails';
import { Campaigns } from '../pages/Marketing/Campaigns';
import { CreateCampaign } from '../pages/Marketing/CreateCampaign';
import { CampaignDetails } from '../pages/Marketing/CampaignDetails';
import { LeadAttribution } from '../pages/Marketing/LeadAttribution';
import { AIOverview } from '../pages/AI/AIOverview';
import { AIConversations } from '../pages/AI/AIConversations';
import { AILeadIntelligence } from '../pages/AI/AILeadIntelligence';
import { AIActivity } from '../pages/AI/AIActivity';
import { AIRecommendations } from '../pages/AI/AIRecommendations';
import { AIPerformance } from '../pages/AI/AIPerformance';
import { AISettings } from '../pages/AI/AISettings';
import { Tasks } from '../pages/Tasks/Tasks';
import { Properties } from '../pages/Properties/Properties';
import { PropertyDetails } from '../pages/Properties/PropertyDetails';
import { Deals } from '../pages/Deals/Deals';
import { Documents } from '../pages/Documents/Documents';
import { AIAssistant } from '../pages/Assistant/AIAssistant';
import { Team } from '../pages/Team/Team';
import { BillingOverview } from '../pages/Billing/BillingOverview';
import { SubscriptionPage } from '../pages/Billing/SubscriptionPage';
import { InvoicePage } from '../pages/Billing/InvoicePage';
import { BillingLayout } from '../pages/Billing/BillingLayout';
import { Settings } from '../pages/Settings/Settings';
import { Profile } from '../pages/Profile/Profile';
import { Roles } from '../pages/Roles/Roles';
import { Account } from '../pages/Account/Account';
import { Preferences } from '../pages/Preferences/Preferences';
import { Notifications } from '../pages/Notifications/Notifications';

// Auth Pages
import { LoginPage as Login } from '../pages/auth/Login';
import { SignupPage as Register } from '../pages/auth/Register';
import { ForgotPassword } from '../pages/auth/ForgotPassword';

export function AppRouter() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<AuthLayout><Outlet /></AuthLayout>}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Protected App Routes */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="leads" element={<Leads />} />
        <Route path="leads/:id" element={<LeadDetails />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="conversations" element={<Conversations />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="properties" element={<Properties />} />
        <Route path="properties/:id" element={<PropertyDetails />} />
        <Route path="deals" element={<Deals />} />
        <Route path="documents" element={<Documents />} />
        <Route path="assistant" element={<AIAssistant />} />
        <Route path="integrations">
          <Route index element={<IntegrationsCenter />} />
          <Route path=":id" element={<IntegrationDetails />} />
        </Route>
        <Route path="automation">
          <Route index element={<AutomationsCenter />} />
          <Route path="workflows" element={<AutomationWorkflows />} />
          <Route path="workflows/new" element={<AutomationBuilder />} />
          <Route path="workflows/:workflowId" element={<AutomationBuilder />} />
          <Route path="runs" element={<AutomationRuns />} />
          <Route path="templates" element={<AutomationTemplates />} />
          <Route path="settings" element={<AutomationSettingsPage />} />
        </Route>
        <Route path="reports">
          <Route index element={<ReportsDashboard />} />
          <Route path="analytics" element={<AnalyticsExplorer />} />
          <Route path="new" element={<ReportBuilder />} />
          <Route path="saved" element={<SavedReports />} />
          <Route path=":reportId" element={<ReportDetails />} />
        </Route>
        <Route path="marketing">
          <Route index element={<MarketingOverview />} />
          <Route path="sources" element={<LeadSources />} />
          <Route path="sources/:sourceId" element={<SourceDetails />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="campaigns/new" element={<CreateCampaign />} />
          <Route path="campaigns/:campaignId" element={<CampaignDetails />} />
          <Route path="attribution" element={<LeadAttribution />} />
        </Route>
        <Route path="ai">
          <Route index element={<AIOverview />} />
          <Route path="conversations" element={<AIConversations />} />
          <Route path="leads" element={<AILeadIntelligence />} />
          <Route path="activity" element={<AIActivity />} />
          <Route path="recommendations" element={<AIRecommendations />} />
          <Route path="performance" element={<AIPerformance />} />
          <Route path="settings" element={<AISettings />} />
        </Route>
        <Route path="analytics" element={<Analytics />} />
        <Route path="team" element={<Team />} />
        <Route path="billing" element={<BillingLayout />}>
          <Route index element={<BillingOverview />} />
          <Route path="subscription" element={<SubscriptionPage />} />
          <Route path="invoices" element={<InvoicePage />} />
        </Route>
        <Route path="roles" element={<Roles />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
        <Route path="account" element={<Account />} />
        <Route path="preferences" element={<Preferences />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>

      {/* Redirect Root */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* Catch-All */}
      <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
    </Routes>
  );
}
