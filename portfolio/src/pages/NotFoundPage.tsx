import { ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';

export default function NotFoundPage() {
  return (
    <main id="main" className="not-found">
      <SEOHead
        title="404 — Page Not Found | Yash Pratap Singh"
        description="The requested page could not be found. Explore Yash Pratap Singh's frontend development portfolio, projects, and experience."
        canonicalPath="/404"
      />

      <div className="section-shell not-found-content">
        <p className="eyebrow mono">ERROR 404 / NOT FOUND</p>
        <h1 className="not-found-heading">Page Not Found</h1>
        <p className="not-found-lead">
          The link you followed may be broken, out of date, or the page may have been moved.
          Please use the links below to explore the portfolio.
        </p>

        <div className="not-found-actions">
          <Link className="button" to="/">
            <Home size={16} /> Return to Homepage
          </Link>
          <Link className="button button-outline" to="/projects">
            Browse Projects <ArrowRight size={16} />
          </Link>
          <Link className="button button-outline" to="/contact">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>

        <nav className="not-found-links" aria-label="Quick directory">
          <p className="mono">QUICK DIRECTORY</p>
          <ul>
            <li>
              <Link to="/about">01 / About Yash</Link>
            </li>
            <li>
              <Link to="/experience">02 / Experience & Education</Link>
            </li>
            <li>
              <Link to="/projects">03 / Selected Projects</Link>
            </li>
            <li>
              <Link to="/skills">04 / Technical Skills</Link>
            </li>
            <li>
              <Link to="/services">05 / Capabilities</Link>
            </li>
            <li>
              <Link to="/contact">06 / Contact Information</Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
}
