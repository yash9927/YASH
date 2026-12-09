export const SITE_CONFIG = {
  name: 'Yash Pratap Singh',
  shortName: 'Yash',
  initials: 'YPS',
  role: 'Frontend Developer',
  tagline: 'Frontend Developer specializing in React.js, JavaScript, and responsive web systems',
  domain: 'https://yashpratapsinghresume.netlify.app',
  email: 'ypsingh730@gmail.com',
  location: 'Najibabad, Uttar Pradesh, India',
  country: 'IN',
  linkedIn: 'https://www.linkedin.com/in/yash-pratap-singh-479965207',
  themeColor: '#F4F2EC',
  ogImage: '/Images/og-image.svg',
  defaultTitle: 'Yash Pratap Singh | Frontend Developer | Portfolio',
  defaultDescription:
    'Frontend Developer experienced in React.js, JavaScript, responsive interfaces, reusable components, and REST API integration across production HRMS and web applications.',
  keywords: [
    'Yash Pratap Singh',
    'Frontend Developer',
    'React.js Developer',
    'JavaScript Developer',
    'Web Developer India',
    'Responsive Web Design',
    'REST API Integration',
    'MyHrMinds',
    'Software Engineer Portfolio',
  ],
  navItems: [
    { label: 'Home', path: '/', id: 'home' },
    { label: 'About', path: '/about', id: 'about' },
    { label: 'Experience', path: '/experience', id: 'experience' },
    { label: 'Projects', path: '/projects', id: 'work' },
    { label: 'Skills', path: '/skills', id: 'skills' },
    { label: 'Services', path: '/services', id: 'capabilities' },
    { label: 'Contact', path: '/contact', id: 'contact' },
  ],
} as const;

export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.domain}${cleanPath === '/' ? '/' : cleanPath}`;
}
