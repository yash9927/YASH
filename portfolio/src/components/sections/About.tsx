import { portfolio } from '../../data/portfolio';
import { Reveal, SectionHeading } from '../ui/Reveal';
export function About() {
  return (
    <section id="about" className="section section-light book-section" data-theme="light">
      <div className="book-covers" aria-hidden="true">
        <i className="book-page book-left" />
        <i className="book-page book-right" />
      </div>
      <div className="section-shell">
        <SectionHeading
          eyebrow="01 / PROFILE"
          title="Responsive interfaces built for real workflows."
        />
        <div className="about-layout">
          <Reveal className="portrait-wrap">
            <div className="portrait-grid" />
            <div className="portrait-placeholder portrait-photo">
              <img
                src="/Images/ProfilePhoto.jpeg"
                alt="Yash Pratap Singh — Frontend Developer"
                width="960"
                height="1280"
                decoding="async"
              />
              <small>YASH / PROFILE</small>
            </div>
            <div className="portrait-caption mono">FIG. 01 — REACT / JAVASCRIPT</div>
          </Reveal>
          <div className="about-copy">
            <Reveal>
              <p className="large-copy">
                I build responsive React.js interfaces that turn business requirements into
                maintainable frontend features.
              </p>
              <p>
                My experience spans production HRMS and payroll workflows, reusable component
                development, and REST API integration across professional and internship roles.
              </p>
              <p>
                I focus on dependable implementation, clear UI structure, and consistent behavior
                across mobile, tablet, and desktop screens.
              </p>
            </Reveal>
            <div className="fact-list">
              {portfolio.facts.map(([value, label], i) => (
                <Reveal key={label} delay={i * 0.04} className="fact-row">
                  <span className="mono">0{i + 1}</span>
                  <strong>{value}</strong>
                  <p>{label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div className="principles">
          <span className="mono">WORK PRINCIPLES</span>
          {[
            'Requirements before implementation',
            'Reusable components',
            'Responsive by default',
            'Debug with context',
          ].map((x) => (
            <strong key={x}>{x}</strong>
          ))}
        </div>
      </div>
    </section>
  );
}
