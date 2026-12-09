import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/portfolio';
export function Work() {
  return (
    <section id="work" className="work-section" data-theme="dark">
      <div className="section-shell work-intro">
        <p className="eyebrow">03 / FEATURED WORK</p>
        <h2>Frontend work for real application workflows.</h2>
        <p>
          Selected professional and project contributions using React.js, JavaScript, reusable
          components, and REST APIs.
        </p>
      </div>
      <div className="project-worlds">
        {projects.map((p, i) => (
          <article
            className={`project-world world-${i % 2}`}
            key={p.slug}
            style={
              {
                '--project-accent': p.accent,
                '--project-foreground': p.foreground,
              } as React.CSSProperties
            }
          >
            <div className="section-shell project-stage">
              <div className="project-meta">
                <span className="mono">
                  0{i + 1} / 0{projects.length}
                </span>
                <span>{p.category}</span>
                <span>{p.status}</span>
              </div>
              <div className="device-scene">
                <div className="device desktop-device">
                  <div className="device-bar">
                    <i />
                    <i />
                    <i />
                    <span>{p.slug}.concept</span>
                  </div>
                  <div className="device-content">
                    <small>{p.category}</small>
                    <strong>{p.visual}</strong>
                    <div className="ui-blocks">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <div className="device tablet-device">
                  <div className="device-content">
                    <small>TABLET</small>
                    <strong>{p.title}</strong>
                    <i className="ui-line" />
                    <i className="ui-line" />
                  </div>
                </div>
                <div className="device phone-device">
                  <small>MOBILE</small>
                  <strong>
                    YPS/
                    <br />
                    {String(i + 1).padStart(2, '0')}
                  </strong>
                  <i />
                </div>
                <span className="view-cursor">VIEW ↗</span>
              </div>
              <div className="project-story">
                <div>
                  <p className="mono">PROJECT / {p.category}</p>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                </div>
                <div className="story-details">
                  <p>
                    <span>ROLE</span>
                    {p.contribution}
                  </p>
                  <p>
                    <span>APPROACH</span>
                    {p.work}
                  </p>
                  <p>
                    <span>STACK</span>
                    {p.tech.join(' / ')}
                  </p>
                </div>
                <Link to={`/work/${p.slug}`} className="case-link">
                  <span>View case study</span>
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-gallery" aria-label="Project interface gallery">
        <div className="gallery-track">
          {projects.map((p, i) => (
            <Link
              to={`/work/${p.slug}`}
              className={`gallery-item gallery-item-${i}`}
              key={p.slug}
              style={
                {
                  '--project-accent': p.accent,
                  '--project-foreground': p.foreground,
                } as React.CSSProperties
              }
            >
              <span className="mono">
                0{i + 1} / 0{projects.length}
              </span>
              <div className="gallery-screen">
                <small>{p.category}</small>
                <strong>{p.visual}</strong>
                <i />
                <i />
              </div>
              <h3>{p.title}</h3>
            </Link>
          ))}
        </div>
        <span className="gallery-cursor mono">VIEW</span>
      </div>
    </section>
  );
}
