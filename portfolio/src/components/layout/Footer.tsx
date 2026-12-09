import { ArrowUp, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { portfolio } from '../../data/portfolio';

export function Footer() {
  const footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="site-footer">
      <div>
        <Link className="wordmark" to="/" aria-label="Yash Pratap Singh — Home">
          YPS<span>.</span>
        </Link>
        <p>Responsive React.js development for maintainable web applications.</p>
      </div>

      <nav className="footer-links" aria-label="Footer navigation">
        {footerLinks.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.label}
          </Link>
        ))}
        <a
          href="/Resume/Yash_Pratap_Singh_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Resume PDF"
        >
          Résumé <ExternalLink size={11} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </a>
      </nav>

      <div className="footer-social">
        {portfolio.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
        <a href={`mailto:${SITE_CONFIG.email}`} aria-label="Send direct email to Yash Pratap Singh">
          Email
        </a>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE_CONFIG.name} · All rights reserved.
        </span>
        <span>Designed & developed with precision.</span>
        <button onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll back to top">
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
