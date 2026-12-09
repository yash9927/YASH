import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { About } from '../components/sections/About';

export default function AboutPage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="About Yash Pratap Singh | Frontend Developer"
        description="Learn about Yash Pratap Singh, a Frontend Developer with ~2 years of experience building responsive React.js web interfaces, HRMS workflows, and reusable UI systems."
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">About</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">PROFILE / OVERVIEW</p>
          <h1 className="subpage-title">About Yash Pratap Singh</h1>
          <p className="subpage-description">
            Frontend Developer based in India, specializing in React.js, modern JavaScript,
            responsive interfaces, and REST API integrations for real-world production workflows.
          </p>
        </div>
      </div>

      <About />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/experience" className="subpage-nav-card">
            <small>NEXT SECTION</small>
            <strong>Experience & Education</strong>
            <span>View career timeline and background <ArrowRight size={14} /></span>
          </Link>
          <Link to="/projects" className="subpage-nav-card">
            <small>SELECTED WORK</small>
            <strong>Frontend Projects</strong>
            <span>Explore production and portal case studies <ArrowRight size={14} /></span>
          </Link>
          <Link to="/contact" className="subpage-nav-card">
            <small>LET’S CONNECT</small>
            <strong>Contact Yash</strong>
            <span>Discuss frontend roles and opportunities <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
