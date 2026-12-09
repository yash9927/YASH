export interface Template {
  id: string;
  title: string;
  content: string;
  category: 'Greeting' | 'Pricing' | 'Follow-up' | 'Appointment' | 'Closing';
}

export const mockTemplates: Template[] = [
  {
    id: 'tpl-1',
    title: 'Initial Greeting',
    content: 'Hi [Name], thank you for reaching out about [Property]. Are you available for a quick call to discuss your requirements?',
    category: 'Greeting'
  },
  {
    id: 'tpl-2',
    title: 'Schedule Viewing',
    content: 'I would love to show you the property. Do you have any availability this week? We have open slots on Tuesday and Thursday afternoons.',
    category: 'Appointment'
  },
  {
    id: 'tpl-3',
    title: 'Following Up',
    content: 'Hi [Name], just checking in to see if you had any questions about the brochure I sent over yesterday.',
    category: 'Follow-up'
  },
  {
    id: 'tpl-4',
    title: 'Pricing Details',
    content: 'The current asking price is [Price]. This includes all listed amenities and two parking spaces.',
    category: 'Pricing'
  }
];
