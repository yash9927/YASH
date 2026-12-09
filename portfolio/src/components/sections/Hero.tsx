import { ArrowDown, ExternalLink } from 'lucide-react';
import React, { useRef } from 'react';
import { portfolio } from '../../data/portfolio';
import { HeroVisual } from '../HeroVisual';
import { useGSAPContext } from '../../hooks/useGSAPContext';
import { motionConfig, scrollDefaults } from '../../animations/motionConfig';

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAPContext(root, (gsap) => {
    const media = gsap.matchMedia();

    // --- NEW: Initial Load Animation ---
    const loadTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } });

    loadTl
      // 1. Line 1: Alphabet by alphabet from the left
      .fromTo(
        '.char-1',
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.04 }
      )
      // 2. Line 2: Word by word from the left
      .fromTo(
        '.word-2',
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1 },
        "-=0.8"
      )
      // 3. Line 3: Alphabet by alphabet from the right
      .fromTo(
        '.char-3',
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.04 },
        "-=0.8"
      );

    // --- EXISTING: Scroll Animation (Completely untouched) ---
    media.add(motionConfig.breakpoints.motion, () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            ...scrollDefaults,
          },
        })
        .to('.title-line-1 span', { y: () => -innerHeight * 0.08, ease: 'none' }, 0)
        .to('.title-line-2 span', { y: () => -innerHeight * 0.1, ease: 'none' }, 0)
        .to('.title-line-3 span', { y: () => -innerHeight * 0.12, ease: 'none' }, 0)
        .to('.hero-gridlines', { yPercent: 9, ease: 'none' }, 0)
        .to('.hero-topline', { x: 28, ease: 'none' }, 0.1)
        .to('.hero-bottom', { y: -42, ease: 'none' }, 0.15)
        .to('.workspace-code', { z: -150, y: 45, ease: 'none' }, 0)
        .to('.workspace-wire', { x: -65, z: -45, ease: 'none' }, 0)
        .to('.workspace-product', { z: 95, scale: 0.96, ease: 'none' }, 0.7)
        .to('.workspace-stage', { scale: 0.94, z: -90, ease: 'none' }, 0.7);
    });

    return () => media.revert();
  });

  return (
    <section id="home" ref={root} className="hero" data-theme="light">
      <div className="hero-gridlines" />
      <div className="hero-topline mono">
        <span>PORTFOLIO / 2026</span>
        <span>FRONTEND DEVELOPMENT PORTFOLIO</span>
      </div>

      <h1
        className="hero-title"
        aria-label="Yash Pratap Singh, frontend developer, responsive web experiences"
      >
        {['YASH PRATAP SINGH', 'FRONTEND', 'DEVELOPER / RESPONSIVE WEB'].map((text, i) => (
          <div className={`title-mask title-line-${i + 1}`} key={text}>
            {/* The outer span is kept intact for your scroll animation */}
            <span>
              {/* Line 1: Alphabet by Alphabet */}
              {i === 0 &&
                text.split('').map((char, j) =>
                  char === ' ' ? (
                    ' ' // Native space preserves layout exactly
                  ) : (
                    <i key={j} className="char-1" style={{ fontStyle: 'normal', display: 'inline-block' }}>
                      {char}
                    </i>
                  )
                )}

              {/* Line 2: Word by Word */}
              {i === 1 &&
                text.split(' ').map((word, j, arr) => (
                  <React.Fragment key={j}>
                    <i className="word-2" style={{ fontStyle: 'normal', display: 'inline-block' }}>
                      {word}
                    </i>
                    {j < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}

              {/* Line 3: Alphabet by Alphabet */}
              {i === 2 &&
                text.split('').map((char, j) =>
                  char === ' ' ? (
                    ' '
                  ) : (
                    <i key={j} className="char-3" style={{ fontStyle: 'normal', display: 'inline-block' }}>
                      {char}
                    </i>
                  )
                )}
            </span>
          </div>
        ))}
      </h1>

      <HeroVisual />

      <div className="hero-bottom">
        <p>{portfolio.person.bio}</p>
        <div className="hero-status mono">
          <span>
            <i />
            {portfolio.person.availability}
          </span>
          <span>{portfolio.person.location}</span>
        </div>
        <div className="hero-actions">
          <a href="#work" className="scroll-button" aria-label="View selected work">
            <span>VIEW WORK</span>
            <ArrowDown />
          </a>
          <a
            href="/Resume/Yash_Pratap_Singh_Resume.pdf"
            className="scroll-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Yash Pratap Singh résumé in a new tab"
          >
            <span>VIEW RÉSUMÉ</span>
            <ExternalLink />
          </a>
        </div>
      </div>
    </section>
  );
}