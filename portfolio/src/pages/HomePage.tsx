import { useRef } from 'react';
import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { ExperienceEducation, Skills } from '../components/sections/SkillsExperience';
import { Work } from '../components/sections/Work';
import { useCinematicScroll } from '../hooks/useCinematicScroll';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG } from '../config/site';

export default function HomePage() {
  const root = useRef<HTMLElement>(null);
  useCinematicScroll(root);

  return (
    <main id="main" ref={root}>
      <SEOHead
        title={SITE_CONFIG.defaultTitle}
        description={SITE_CONFIG.defaultDescription}
        canonicalPath="/"
      />
      <Hero />
      <TransitionWall label="01 / PROFILE" direction="up" />
      <About />
      <TransitionWall label="02 / EXPERIENCE" direction="left" />
      <ExperienceEducation />
      <TransitionWall label="03 / SELECTED WORK" direction="right" />
      <Work />
      <Skills />
      <TransitionWall label="04 / CAPABILITIES" direction="left" />
      <Services />
      <TransitionWall label="05 / CONTACT" direction="up" />
      <Contact />
    </main>
  );
}

function TransitionWall({
  label,
  direction,
}: {
  label: string;
  direction: 'left' | 'right' | 'up';
}) {
  return (
    <div className="transition-wall" data-direction={direction} aria-hidden="true">
      <div className="wall-plane wall-back" />
      <div className="wall-plane wall-front">
        <span>{label}</span>
      </div>
    </div>
  );
}
