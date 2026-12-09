const fs = require('fs');
const path = require('path');

const directories = [
    "src/app/providers",
    "src/app/layouts",
    "src/themes/tokens",
    "src/features/dashboard/components",
    "src/features/dashboard/hooks",
    "src/features/leads/components",
    "src/features/leads/hooks",
    "src/features/conversations/components",
    "src/features/conversations/hooks",
    "src/features/calendar/components",
    "src/features/automations/components",
    "src/features/ai-settings",
    "src/features/analytics/components/charts",
    "src/features/billing",
    "src/features/team",
    "src/features/notifications",
    "src/features/onboarding/steps",
    "src/features/marketing",
    "src/components/ui",
    "src/components/shared",
    "src/lib/api",
    "src/lib/hooks",
    "src/lib/utils",
    "src/lib/types",
    "src/store",
    "src/styles"
];

for (const dir of directories) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

const files = {
    "public/favicon.svg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='#000'/></svg>",
    ".env.example": "VITE_SUPABASE_URL=your_url\nVITE_SUPABASE_ANON_KEY=your_key",
    "src/vite-env.d.ts": "/// <reference types=\"vite/client\" />",
    "src/app/App.tsx": "import { RoutesConfig } from './routes';\nimport { ThemeProvider } from './providers/ThemeProvider';\nimport { QueryProvider } from './providers/QueryProvider';\nimport { AuthProvider } from './providers/AuthProvider';\n\nexport default function App() { return <ThemeProvider><QueryProvider><AuthProvider><RoutesConfig /></AuthProvider></QueryProvider></ThemeProvider>; }",
    "src/app/routes.tsx": "import { BrowserRouter, Routes, Route } from 'react-router-dom';\nimport { AppLayout } from './layouts/AppLayout';\nimport { AuthLayout } from './layouts/AuthLayout';\nimport { MarketingLayout } from './layouts/MarketingLayout';\n\nimport { LandingPage } from '@/features/marketing/LandingPage';\nimport { PricingPage } from '@/features/marketing/PricingPage';\nimport { LeadsInboxPage } from '@/features/leads/LeadsInboxPage';\nimport { LeadDetailPage } from '@/features/leads/LeadDetailPage';\nimport { ShowingsCalendarPage } from '@/features/calendar/ShowingsCalendarPage';\nimport { AutomationsPage } from '@/features/automations/AutomationsPage';\nimport { AISettingsPage } from '@/features/ai-settings/AISettingsPage';\nimport { AnalyticsPage } from '@/features/analytics/AnalyticsPage';\nimport { BillingPage } from '@/features/billing/BillingPage';\nimport { TeamManagementPage } from '@/features/team/TeamManagementPage';\nimport { NotificationsCenter } from '@/features/notifications/NotificationsCenter';\nimport { OnboardingWizard } from '@/features/onboarding/OnboardingWizard';\n\nexport function RoutesConfig() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route element={<MarketingLayout />}>\n          <Route path=\"/\" element={<LandingPage />} />\n          <Route path=\"/pricing\" element={<PricingPage />} />\n        </Route>\n        <Route element={<AuthLayout />}>\n          <Route path=\"/login\" element={<div>Login</div>} />\n          <Route path=\"/signup\" element={<div>Signup</div>} />\n          <Route path=\"/onboarding\" element={<OnboardingWizard />} />\n        </Route>\n        <Route path=\"/app\" element={<AppLayout />}>\n          <Route index element={<div>Dashboard</div>} />\n          <Route path=\"leads\" element={<LeadsInboxPage />} />\n          <Route path=\"leads/:leadId\" element={<LeadDetailPage />} />\n          <Route path=\"calendar\" element={<ShowingsCalendarPage />} />\n          <Route path=\"automations\" element={<AutomationsPage />} />\n          <Route path=\"ai-settings\" element={<AISettingsPage />} />\n          <Route path=\"analytics\" element={<AnalyticsPage />} />\n          <Route path=\"billing\" element={<BillingPage />} />\n          <Route path=\"team\" element={<TeamManagementPage />} />\n          <Route path=\"notifications\" element={<NotificationsCenter />} />\n          <Route path=\"settings\" element={<div>Settings</div>} />\n        </Route>\n      </Routes>\n    </BrowserRouter>\n  );\n}",
    "src/app/providers/ThemeProvider.tsx": "import { ReactNode } from 'react';\nexport const ThemeProvider = ({ children }: { children: ReactNode }) => <>{children}</>;",
    "src/app/providers/QueryProvider.tsx": "import { QueryClient, QueryClientProvider } from '@tanstack/react-query';\nconst queryClient = new QueryClient();\nexport const QueryProvider = ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;",
    "src/app/providers/AuthProvider.tsx": "import { ReactNode } from 'react';\nexport const AuthProvider = ({ children }: { children: ReactNode }) => <>{children}</>;",
    "src/app/layouts/AppLayout.tsx": "import { Outlet } from 'react-router-dom';\nexport const AppLayout = () => <div>App Layout <Outlet /></div>;",
    "src/app/layouts/AuthLayout.tsx": "import { Outlet } from 'react-router-dom';\nexport const AuthLayout = () => <div>Auth Layout <Outlet /></div>;",
    "src/app/layouts/MarketingLayout.tsx": "import { Outlet } from 'react-router-dom';\nexport const MarketingLayout = () => <div>Marketing Layout <Outlet /></div>;",
    "src/themes/theme-config.ts": "export const themeConfig = {};",
    "src/themes/tokens/midnight.css": "/* midnight */",
    "src/themes/tokens/sunrise.css": "/* sunrise */",
    "src/themes/tokens/forest.css": "/* forest */",
    "src/themes/tokens/slate.css": "/* slate */",
    "src/themes/tokens/sand.css": "/* sand */",
    "src/themes/tokens/highcontrast.css": "/* highcontrast */",
    "src/themes/ThemeSwitcher.tsx": "export const ThemeSwitcher = () => <div>ThemeSwitcher</div>;",
    "src/features/dashboard/DashboardPage.tsx": "export const DashboardPage = () => <div>Dashboard page - coming soon</div>;",
    "src/features/leads/components/LeadTable.tsx": "export const LeadTable = () => <div>LeadTable</div>;",
    "src/features/leads/components/LeadStatusBadge.tsx": "export const LeadStatusBadge = () => <div>LeadStatusBadge</div>;",
    "src/features/leads/components/LeadFilters.tsx": "export const LeadFilters = () => <div>LeadFilters</div>;",
    "src/features/leads/hooks/useLeads.ts": "export const useLeads = () => {};",
    "src/features/leads/hooks/useLeadDetail.ts": "export const useLeadDetail = () => {};",
    "src/features/leads/LeadsInboxPage.tsx": "export const LeadsInboxPage = () => <div>LeadsInbox page - coming soon</div>;",
    "src/features/leads/LeadDetailPage.tsx": "export const LeadDetailPage = () => <div>LeadDetail page - coming soon</div>;",
    "src/features/conversations/components/ChatThread.tsx": "export const ChatThread = () => <div>ChatThread</div>;",
    "src/features/conversations/components/TakeoverToggle.tsx": "export const TakeoverToggle = () => <div>TakeoverToggle</div>;",
    "src/features/calendar/ShowingsCalendarPage.tsx": "export const ShowingsCalendarPage = () => <div>Calendar page - coming soon</div>;",
    "src/features/automations/components/SequenceBuilder.tsx": "export const SequenceBuilder = () => <div>SequenceBuilder</div>;",
    "src/features/automations/components/TriggerBlock.tsx": "export const TriggerBlock = () => <div>TriggerBlock</div>;",
    "src/features/automations/AutomationsPage.tsx": "export const AutomationsPage = () => <div>Automations page - coming soon</div>;",
    "src/features/ai-settings/AISettingsPage.tsx": "export const AISettingsPage = () => <div>AI Settings page - coming soon</div>;",
    "src/features/analytics/AnalyticsPage.tsx": "export const AnalyticsPage = () => <div>Analytics page - coming soon</div>;",
    "src/features/billing/BillingPage.tsx": "export const BillingPage = () => <div>Billing page - coming soon</div>;",
    "src/features/team/TeamManagementPage.tsx": "export const TeamManagementPage = () => <div>Team Management page - coming soon</div>;",
    "src/features/notifications/NotificationsCenter.tsx": "export const NotificationsCenter = () => <div>Notifications page - coming soon</div>;",
    "src/features/onboarding/steps/ConnectLeadSources.tsx": "export const ConnectLeadSources = () => <div>ConnectLeadSources</div>;",
    "src/features/onboarding/steps/ConnectCalendar.tsx": "export const ConnectCalendar = () => <div>ConnectCalendar</div>;",
    "src/features/onboarding/steps/AIPersonaSetup.tsx": "export const AIPersonaSetup = () => <div>AIPersonaSetup</div>;",
    "src/features/onboarding/OnboardingWizard.tsx": "export const OnboardingWizard = () => <div>Onboarding page - coming soon</div>;",
    "src/features/marketing/LandingPage.tsx": "export const LandingPage = () => <div>Landing page - coming soon</div>;",
    "src/features/marketing/PricingPage.tsx": "export const PricingPage = () => <div>Pricing page - coming soon</div>;",
    "src/components/shared/StatCard.tsx": "export const StatCard = () => <div>StatCard</div>;",
    "src/components/shared/EmptyState.tsx": "export const EmptyState = () => <div>EmptyState</div>;",
    "src/components/shared/PageHeader.tsx": "export const PageHeader = () => <div>PageHeader</div>;",
    "src/components/shared/Sidebar.tsx": "export const Sidebar = () => <div>Sidebar</div>;",
    "src/lib/api/client.ts": "import { createClient } from '@supabase/supabase-js';\nexport const supabase = createClient(import.meta.env.VITE_SUPABASE_URL || 'http://localhost', import.meta.env.VITE_SUPABASE_ANON_KEY || 'key');",
    "src/lib/api/leads.api.ts": "export const leadsApi = {};",
    "src/lib/api/automations.api.ts": "export const automationsApi = {};",
    "src/lib/api/calendar.api.ts": "export const calendarApi = {};",
    "src/lib/hooks/useAuth.ts": "export const useAuth = () => {};",
    "src/lib/hooks/useDebounce.ts": "export const useDebounce = () => {};",
    "src/lib/utils/formatters.ts": "export const formatters = {};",
    "src/lib/types/lead.types.ts": "export type Lead = {};",
    "src/lib/types/automation.types.ts": "export type Automation = {};",
    "src/store/useThemeStore.ts": "import { create } from 'zustand';\nexport const useThemeStore = create(() => ({}));",
    "src/store/useUIStore.ts": "import { create } from 'zustand';\nexport const useUIStore = create(() => ({}));",
    "src/store/useNotificationStore.ts": "import { create } from 'zustand';\nexport const useNotificationStore = create(() => ({}));",
    "src/main.tsx": "import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './app/App';\nimport './styles/globals.css';\n\nReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>\n);"
};

for (const [filePath, content] of Object.entries(files)) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, content, 'utf8');
    } else {
        // Only overwrite main.tsx
        if (filePath === 'src/main.tsx') {
            fs.writeFileSync(filePath, content, 'utf8');
        }
    }
}
