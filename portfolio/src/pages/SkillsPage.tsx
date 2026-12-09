import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { Skills } from '../components/sections/SkillsExperience';

export default function SkillsPage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="Skills & Technologies | Yash Pratap Singh"
        description="Comprehensive technical skills, frontend architecture, styling frameworks, tools, and computer science foundations of Yash Pratap Singh."
        canonicalPath="/skills"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Skills', path: '/skills' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Skills</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">TECH STACK / ARCHITECTURE</p>
          <h1 className="subpage-title">Skills & Technical Competencies</h1>
          <p className="subpage-description">
            Production-tested expertise in React.js, JavaScript ES6+, responsive interface engineering,
            state management, REST API integration, and collaborative delivery.
          </p>
        </div>
      </div>

      <Skills />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/services" className="subpage-nav-card">
            <small>PRACTICE</small>
            <strong>Frontend Capabilities</strong>
            <span>See how these skills translate to services <ArrowRight size={14} /></span>
          </Link>
          <Link to="/projects" className="subpage-nav-card">
            <small>APPLIED</small>
            <strong>Selected Projects</strong>
            <span>View code and architecture in production <ArrowRight size={14} /></span>
          </Link>
          <Link to="/contact" className="subpage-nav-card">
            <small>COLLABORATE</small>
            <strong>Get In Touch</strong>
            <span>Discuss your team's frontend requirements <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
