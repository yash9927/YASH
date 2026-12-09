import { useState } from 'react';
import { portfolio } from '../../data/portfolio';
import { Reveal, SectionHeading } from '../ui/Reveal';
export function Skills() {
  const [active, setActive] = useState(0);
  return (
    <section id="skills" className="section architecture-section section-light" data-theme="light">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 / ARCHITECTURE"
          title="Frontend skills grounded in production work."
          copy="React.js, JavaScript, responsive UI, and API integration supported by collaborative development practices."
        />
        <div className="architecture" role="group" aria-label="Technology architecture">
          <div className="architecture-center">
            <small>CORE OUTPUT</small>
            <strong>
              Web
              <br />
              Experiences
            </strong>
            <span>05 connected systems</span>
          </div>
          <div className="architecture-orbit" />
          {portfolio.skills.map((g, i) => (
            <button
              key={g.title}
              className={`architecture-node node-${i} ${active === i ? 'active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
            >
              <span className="mono">0{i + 1}</span>
              <strong>{g.title}</strong>
              <div>
                {g.items.map((x) => (
                  <em key={x}>{x}</em>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceEducation() {
  return (
    <section id="experience" className="section experience-section" data-theme="dark">
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 / EXPERIENCE & EDUCATION"
          title="Professional experience and education."
          copy="Approximately two years of combined internship and professional frontend experience, supported by a computer science education."
        />
        <div className="experience-layout">
          <div className="timeline-track">
            <i className="timeline-fill" />
          </div>
          <div>
            {portfolio.experience.map((x, i) => (
              <article className="timeline-entry" key={x.date}>
                <div className="journey-year">
                  <span>{x.date.slice(0, 4)}</span>
                  <small>({String(i + 1).padStart(2, '0')})</small>
                </div>
                <div className="journey-copy">
                  <small>{x.date}</small>
                  <strong className="timeline-organization">{x.organization}</strong>
                  <h3>
                    <span>{x.title}</span>
                  </h3>
                  <p>{x.text}</p>
                </div>
                <div className={`journey-visual journey-visual-${i}`} aria-hidden="true">
                  <div className="journey-browser">
                    <i />
                    <i />
                    <i />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="process-panel">
            <p className="eyebrow">BUILD PROCESS</p>
            <div className="process-object" aria-hidden="true">
              <i className="process-note note-a" />
              <i className="process-note note-b" />
              <i className="process-note note-c" />
              <div className="process-frame">
                <span />
                <span />
                <span />
              </div>
            </div>
            {portfolio.process.map(([n, t, d]) => (
              <Reveal className="process-row" key={n}>
                <span>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
