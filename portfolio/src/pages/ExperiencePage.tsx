import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { ExperienceEducation } from '../components/sections/SkillsExperience';

export default function ExperiencePage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="Experience & Education | Yash Pratap Singh"
        description="Professional frontend development experience, internships, engineering education, and delivery process of Yash Pratap Singh."
        canonicalPath="/experience"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Experience', path: '/experience' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Experience</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">CAREER / BACKGROUND</p>
          <h1 className="subpage-title">Experience & Education</h1>
          <p className="subpage-description">
            Approximately two years of combined internship and professional frontend engineering
            experience, backed by a strong Computer Science foundation.
          </p>
        </div>
      </div>

      <ExperienceEducation />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/projects" className="subpage-nav-card">
            <small>FEATURED</small>
            <strong>Project Case Studies</strong>
            <span>See production systems built with React.js <ArrowRight size={14} /></span>
          </Link>
          <Link to="/skills" className="subpage-nav-card">
            <small>STACK</small>
            <strong>Technical Skills</strong>
            <span>Inspect architecture and core competencies <ArrowRight size={14} /></span>
          </Link>
          <Link to="/contact" className="subpage-nav-card">
            <small>OPPORTUNITY</small>
            <strong>Get In Touch</strong>
            <span>Send a message regarding frontend roles <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
