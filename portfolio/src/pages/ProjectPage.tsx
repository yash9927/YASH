import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { Pill, Reveal } from '../components/ui/Reveal';
import { SEOHead } from '../components/seo/SEOHead';

export default function ProjectPage() {
  const reduceMotion = useReducedMotion();
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const p = projects[index];

  if (!p) {
    return (
      <main className="not-found">
        <SEOHead
          title="Project Not Found | Yash Pratap Singh"
          description="The requested project case study could not be found."
          canonicalPath="/projects"
        />
        <p className="eyebrow">404 / PROJECT NOT FOUND</p>
        <h1>That case study isn’t here.</h1>
        <p>The requested project may have been moved or updated.</p>
        <Link className="button" to="/projects">
          Browse all projects
        </Link>
      </main>
    );
  }

  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];

  return (
    <main id="main" className="case-study">
      <SEOHead
        title={`${p.title} — Case Study | Yash Pratap Singh`}
        description={`${p.title} (${p.category}): ${p.summary} Frontend implementation by Yash Pratap Singh using ${p.tech.join(', ')}.`}
        canonicalPath={`/projects/${p.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: p.title, path: `/projects/${p.slug}` },
        ]}
      />

      <div className="case-hero section-shell">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link className="back-link" to="/projects">
            <ArrowLeft size={14} /> All projects
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{p.title}</span>
        </nav>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="project-kicker">
            <span>{p.category}</span>
            <span>{p.year}</span>
          </div>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <div className="pills">
            {p.tech.map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
        </motion.div>

        <div
          className="case-visual"
          style={
            {
              '--project-accent': p.accent,
              '--project-foreground': p.foreground,
            } as React.CSSProperties
          }
        >
          <small>{p.status.toUpperCase()}</small>
          <strong>{p.visual}</strong>
          <div>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <article className="section-shell case-body">
        <Reveal className="case-overview">
          <p className="eyebrow">OVERVIEW</p>
          <h2>Frontend contribution and implementation.</h2>
          <div>
            <p>
              <strong>Context</strong>
              {p.context}
            </p>
            <p>
              <strong>Frontend work</strong>
              {p.work}
            </p>
            <p>
              <strong>My contribution</strong>
              {p.contribution}
            </p>
          </div>
        </Reveal>

        <CaseBlock number="01" title="Responsibilities" items={p.responsibilities} />
        <CaseBlock number="02" title="Implementation" items={p.approach} />

        <div className="responsive-preview">
          <div>
            <span>Desktop / 1440</span>
            <strong>{p.visual}</strong>
          </div>
          <div>
            <span>Mobile / 390</span>
            <strong>{p.title}</strong>
          </div>
        </div>

        <CaseBlock number="03" title="Contribution highlights" items={p.highlights} />

        <Reveal className="outcome">
          <p className="eyebrow">Project status</p>
          <h2>{p.status}</h2>
          <p>
            This page describes Yash’s verified frontend contribution without implying sole
            ownership or publishing confidential product information.
          </p>
          <Link className="button case-contact" to="/contact">
            Discuss frontend opportunities <ExternalLink size={15} />
          </Link>
        </Reveal>
      </article>

      <nav className="project-pagination" aria-label="Project navigation">
        <Link to={`/projects/${previous.slug}`}>
          <ArrowLeft size={16} />
          <div>
            <small>Previous project</small>
            <strong>{previous.title}</strong>
          </div>
        </Link>
        <Link to={`/projects/${next.slug}`}>
          <div>
            <small>Next project</small>
            <strong>{next.title}</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
      </nav>
    </main>
  );
}

function CaseBlock({ number, title, items }: { number: string; title: string; items: string[] }) {
  return (
    <Reveal className="case-block">
      <div>
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      <ol>
        {items.map((x, i) => (
          <li key={x}>
            <span>0{i + 1}</span>
            {x}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
