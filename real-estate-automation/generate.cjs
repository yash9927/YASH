const fs = require('fs');
const path = require('path');
const pages = [
  'Dashboard/Dashboard.tsx',
  'Conversations/Conversations.tsx',
  'Calendar/Calendar.tsx',
  'Automations/Automations.tsx',
  'Analytics/Analytics.tsx',
  'Team/Team.tsx',
  'Billing/Billing.tsx',
  'Settings/Settings.tsx',
  'Profile/Profile.tsx',
  'auth/ForgotPassword.tsx'
];
pages.forEach(p => {
  const fullPath = path.join('src/pages', p);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const name = path.basename(p, '.tsx');
  fs.writeFileSync(fullPath, `import { PageHeader } from '../../components/layout/PageHeader';\nimport { ContentContainer } from '../../components/layout/ContentContainer';\n\nexport function ${name}() {\n  return (\n    <ContentContainer>\n      <PageHeader title="${name}" description="Manage your ${name.toLowerCase()} here." />\n      <div className="flex items-center justify-center h-64 border border-border/50 border-dashed rounded-xl bg-surface/50 text-text-secondary">\n        ${name} Placeholder\n      </div>\n    </ContentContainer>\n  );\n}\n`);
});
console.log('Placeholders created');
