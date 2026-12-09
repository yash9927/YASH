import type { Project } from '../types';

export const portfolio = {
  person: {
    name: 'Yash Pratap Singh',
    shortName: 'Yash',
    initials: 'YPS',
    role: 'Frontend Developer',
    experience: 'Approximately 2 years',
    email: 'ypsingh730@gmail.com',
    location: 'Najibabad, Uttar Pradesh, India',
    availability: 'Open to frontend development opportunities',
    bio: 'Frontend Developer building responsive and maintainable React.js interfaces.',
  },
  navigation: [
    ['Home', 'home'],
    ['About', 'about'],
    ['Experience', 'experience'],
    ['Work', 'work'],
    ['Skills', 'skills'],
    ['Contact', 'contact'],
  ],
  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-pratap-singh-479965207' }],
  specialties: ['React.js', 'JavaScript', 'Reusable Components', 'Responsive Design', 'REST APIs'],
  facts: [
    ['~02', 'Years of combined experience'],
    ['React.js', 'Primary frontend framework'],
    ['Production', 'Application experience'],
    ['REST APIs', 'Integration experience'],
    ['India', 'Based in Uttar Pradesh'],
  ],
  skills: [
    { title: 'Frontend core', items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3'] },
    {
      title: 'Styling',
      items: ['Tailwind CSS', 'Bootstrap', 'Responsive design'],
    },
    {
      title: 'Frontend engineering',
      items: [
        'REST API integration',
        'Reusable components',
        'UI debugging',
        'Cross-browser compatibility',
        'Performance optimization',
      ],
    },
    {
      title: 'Tools & delivery',
      items: [
        'Git',
        'GitHub',
        'Agile collaboration',
        'Requirements analysis',
        'Production issue resolution',
      ],
    },
    {
      title: 'CS foundations',
      items: ['Programming', 'Data structures', 'Algorithms', 'Databases'],
    },
  ],
  experience: [
    {
      date: '2025 · March — Present',
      title: 'Web Developer (Frontend)',
      organization: 'Kamleshkhyati Infosolutions · Noida, India',
      text: 'Develop and maintain responsive React.js interfaces for MyHrMinds, translating HR and payroll requirements into reusable, API-integrated frontend workflows.',
    },
    {
      date: '2024 · September — February 2025',
      title: 'Frontend Developer Intern',
      organization: 'Ftechiz Solutions Pvt Ltd · Dehradun, India',
      text: 'Contributed to production web applications through responsive interfaces, reusable React.js components, testing, debugging, and collaborative Git workflows.',
    },
    {
      date: '2020 — 2024',
      title: 'B.Tech in Computer Science and Engineering',
      organization: 'College of Engineering Roorkee · Uttarakhand Technical University',
      text: 'Graduated with a 7.31 / 10 CGPA, with foundations in programming, data structures, algorithms, database management, and software development.',
    },
  ],
  process: [
    [
      '01',
      'Discover',
      'Review requirements, existing workflows, technical constraints, and expected behavior.',
    ],
    [
      '02',
      'Plan',
      'Break the work into reusable components, data needs, responsive states, and delivery steps.',
    ],
    [
      '03',
      'Build',
      'Implement responsive React.js interfaces and connect them to the required application data.',
    ],
    [
      '04',
      'Refine & launch',
      'Test across screen sizes, debug interface issues, and resolve production feedback.',
    ],
  ],
  services: [
    {
      title: 'React interface development',
      text: 'Building maintainable application interfaces with React.js, JavaScript, and component-based development practices.',
    },
    {
      title: 'Responsive frontend development',
      text: 'Developing interfaces that remain usable and consistent across mobile, tablet, and desktop screens.',
    },
    {
      title: 'Reusable component development',
      text: 'Translating requirements into reusable UI components that support consistent, maintainable application screens.',
    },
    {
      title: 'REST API integration',
      text: 'Connecting frontend workflows to application data and handling integration behavior across user-facing screens.',
    },
    {
      title: 'UI debugging and issue resolution',
      text: 'Investigating interface and data-integration problems and delivering focused production fixes.',
    },
    {
      title: 'Cross-device interface improvement',
      text: 'Improving responsive behavior and cross-browser compatibility while preserving established product workflows.',
    },
  ],
  contact: {
    reasons: ['Job opportunity', 'Freelance project', 'Collaboration', 'Other'],
  },
} as const;

export const projects: Project[] = [
  {
    slug: 'myhrminds',
    title: 'MyHrMinds',
    category: 'HRMS & payroll platform',
    year: 'Professional work',
    summary:
      'Frontend contributions to a production HRMS and payroll platform for multi-level organizations.',
    context:
      'Professional team work completed at Kamleshkhyati Infosolutions across HR, payroll, compliance, and employee-management workflows.',
    work: 'Built reusable, responsive React.js interfaces and integrated REST APIs for workflow-driven application screens.',
    contribution: 'Frontend development as part of the Kamleshkhyati Infosolutions product team',
    status: 'Professional team project',
    tech: ['React.js', 'JavaScript', 'REST APIs', 'Tailwind CSS', 'Bootstrap', 'Git'],
    accent: '#F4F2EC',
    foreground: '#0A0A0C',
    visual: 'Workflow-driven HR and payroll interfaces.',
    responsibilities: [
      'Develop responsive employee onboarding and verification screens',
      'Support attendance, shifts, compliance, and salary-processing workflows',
      'Contribute to role-based interfaces for multi-level organizations',
    ],
    approach: [
      'Translate HR and payroll requirements into maintainable frontend features',
      'Build reusable components with React.js and JavaScript',
      'Integrate Aadhaar, PAN, UAN, ESIC, bank, attendance, and payroll APIs',
    ],
    highlights: [
      'Responsive layouts across employee-management workflows',
      'REST API integration for verification and payroll operations',
      'Interface troubleshooting and cross-device usability improvements',
    ],
  },
  {
    slug: 'followup-software',
    title: 'FollowUp Software',
    category: 'Workflow application',
    year: 'Frontend contribution',
    summary:
      'Responsive frontend screens and reusable components for a workflow-driven application experience.',
    context:
      'Contributed frontend implementation using React.js and JavaScript without disclosing unverified product or business details.',
    work: 'Integrated REST APIs, maintained consistent behavior across screen sizes, and debugged interface and data-integration issues.',
    contribution: 'Responsive frontend implementation, reusable components, API integration',
    status: 'Professional project',
    tech: ['React.js', 'JavaScript', 'REST APIs', 'Responsive UI'],
    accent: '#F4F2EC',
    foreground: '#0A0A0C',
    visual: 'Maintainable screens for connected workflows.',
    responsibilities: [
      'Contribute responsive application screens',
      'Build reusable React.js components',
      'Maintain consistent behavior across screen sizes',
    ],
    approach: [
      'Implement workflow-driven frontend experiences',
      'Connect screens to REST API data',
      'Debug interface and integration behavior',
    ],
    highlights: [
      'Component-based React.js implementation',
      'Maintainable frontend structure',
      'Responsive behavior for mobile, tablet, and desktop',
    ],
  },
  {
    slug: 'astrology-portal',
    title: 'Astrology Portal',
    category: 'Content-rich web portal',
    year: 'Frontend project',
    summary:
      'Responsive user-facing interfaces for a content-rich portal across mobile, tablet, and desktop.',
    context:
      'Frontend development focused on presenting application content through reusable and responsive interface components.',
    work: 'Developed React.js screens, integrated application data, and maintained usability across device sizes.',
    contribution: 'Frontend development, reusable UI components, responsive implementation',
    status: 'Project contribution',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    accent: '#F4F2EC',
    foreground: '#0A0A0C',
    visual: 'Content-rich interfaces across every screen.',
    responsibilities: [
      'Develop responsive user-facing interfaces',
      'Create reusable UI components',
      'Maintain mobile, tablet, and desktop usability',
    ],
    approach: [
      'Build interfaces with React.js and JavaScript',
      'Style responsive layouts with HTML, CSS, and Tailwind CSS',
      'Integrate application data into content-rich screens',
    ],
    highlights: [
      'Reusable component structure',
      'Application-data integration',
      'Consistent responsive behavior across device sizes',
    ],
  },
];
