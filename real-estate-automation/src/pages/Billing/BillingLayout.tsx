
import { Outlet, NavLink } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { CreditCard, FileText, Settings } from 'lucide-react';
import { cn } from '../../lib/utils/utils';

export function BillingLayout() {
  const navItems = [
    { label: 'Overview', path: '/app/billing', end: true, icon: CreditCard },
    { label: 'Subscription', path: '/app/billing/subscription', end: false, icon: Settings },
    { label: 'Invoices', path: '/app/billing/invoices', end: false, icon: FileText },
  ];

  return (
    <ContentContainer>
      <PageHeader 
        title="Billing & Subscription" 
        description="Manage your subscription, payment methods, and billing activity." 
      />
      
      {/* Sub Navigation */}
      <div className="flex items-center gap-6 border-b border-border mb-6">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) => cn(
              "flex items-center gap-2 pb-3 px-1 border-b-2 transition-colors text-sm font-medium",
              isActive 
                ? "border-primary text-primary" 
                : "border-transparent text-text-secondary hover:text-text-primary hover:border-border"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Render Current Page */}
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
    </ContentContainer>
  );
}
