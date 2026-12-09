import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { Work } from '../components/sections/Work';

export default function ProjectsPage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="Projects & Work | Yash Pratap Singh"
        description="Explore frontend web projects and case studies by Yash Pratap Singh, including production HRMS platforms, workflow applications, and responsive portals."
        canonicalPath="/projects"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Projects</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">PORTFOLIO / CASE STUDIES</p>
          <h1 className="subpage-title">Frontend Projects & Selected Work</h1>
          <p className="subpage-description">
            Production contributions, workflow systems, and responsive web applications built with
            React.js, JavaScript, Tailwind CSS, and REST API integrations.
          </p>
        </div>
      </div>

      <Work />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/skills" className="subpage-nav-card">
            <small>CORE CAPABILITIES</small>
            <strong>Technical Architecture</strong>
            <span>Explore technologies, libraries, and tools <ArrowRight size={14} /></span>
          </Link>
          <Link to="/services" className="subpage-nav-card">
            <small>SOLUTIONS</small>
            <strong>Engineering Services</strong>
            <span>Review frontend capabilities and offerings <ArrowRight size={14} /></span>
          </Link>
          <Link to="/contact" className="subpage-nav-card">
            <small>START CONVERSATION</small>
            <strong>Contact Yash</strong>
            <span>Discuss your frontend development needs <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
