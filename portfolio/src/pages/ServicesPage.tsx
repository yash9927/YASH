import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { Services } from '../components/sections/Services';

export default function ServicesPage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="Services & Capabilities | Yash Pratap Singh"
        description="Frontend engineering capabilities and services: React application development, reusable UI components, responsive layouts, API integrations, and UI performance optimization."
        canonicalPath="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Services</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">SERVICES / CAPABILITIES</p>
          <h1 className="subpage-title">Frontend Development Capabilities</h1>
          <p className="subpage-description">
            Tailored engineering services focused on building maintainable React.js interfaces,
            cross-device responsive experiences, and reliable data-driven web applications.
          </p>
        </div>
      </div>

      <Services />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/projects" className="subpage-nav-card">
            <small>PROOF OF WORK</small>
            <strong>View Projects</strong>
            <span>See how these capabilities were delivered <ArrowRight size={14} /></span>
          </Link>
          <Link to="/experience" className="subpage-nav-card">
            <small>BACKGROUND</small>
            <strong>Career Experience</strong>
            <span>Review professional roles and timeline <ArrowRight size={14} /></span>
          </Link>
          <Link to="/contact" className="subpage-nav-card">
            <small>COMMISSION / HIRE</small>
            <strong>Contact Yash</strong>
            <span>Discuss your web application needs <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
