import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { Contact } from '../components/sections/Contact';

export default function ContactPage() {
  return (
    <main id="main" className="subpage">
      <SEOHead
        title="Contact Yash Pratap Singh | Frontend Developer"
        description="Connect with Yash Pratap Singh regarding frontend development roles, full-time engineering opportunities, or technical project collaborations."
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <div className="subpage-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="back-link">
            <ArrowLeft size={14} /> Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Contact</span>
        </nav>

        <div className="subpage-intro">
          <p className="eyebrow">GET IN TOUCH / COLLABORATION</p>
          <h1 className="subpage-title">Contact & Communication</h1>
          <p className="subpage-description">
            Looking for a dependable frontend developer? Share your project requirements or open
            position details below and I will respond promptly via email.
          </p>
        </div>
      </div>

      <Contact />

      <section className="subpage-footer-nav section-shell">
        <div className="subpage-nav-grid">
          <Link to="/projects" className="subpage-nav-card">
            <small>EXPLORE</small>
            <strong>Frontend Projects</strong>
            <span>Review portfolio work and case studies <ArrowRight size={14} /></span>
          </Link>
          <Link to="/about" className="subpage-nav-card">
            <small>PROFILE</small>
            <strong>About Yash</strong>
            <span>Learn more about background and principles <ArrowRight size={14} /></span>
          </Link>
          <Link to="/experience" className="subpage-nav-card">
            <small>RESUME</small>
            <strong>Experience & Education</strong>
            <span>View timeline and download PDF resume <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
