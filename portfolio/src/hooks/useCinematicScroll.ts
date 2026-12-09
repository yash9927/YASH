import { useEffect, type RefObject } from 'react';

export function useCinematicScroll(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current) return;
    let disposed = false;
    let cleanup = () => {};

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (disposed || !root.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          const media = gsap.matchMedia();

          media.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
              const direction = element.dataset.reveal ?? 'up';
              const from =
                direction === 'left' ? { x: -60 } : direction === 'right' ? { x: 60 } : { y: 55 };
              gsap.fromTo(
                element,
                { ...from, opacity: 0 },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: element,
                    start: 'top 92%',
                    end: 'top 68%',
                    scrub: 0.55,
                    invalidateOnRefresh: true,
                  },
                },
              );
            });

            gsap.utils.toArray<HTMLElement>('.transition-wall').forEach((wall) => {
              const dir = wall.dataset.direction;
              const isLeft = dir === 'left';
              const isRight = dir === 'right';
              const planes = wall.querySelectorAll('.wall-plane');
              const text = wall.querySelector('.wall-front span');

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: wall,
                  start: 'top 95%',
                  end: 'bottom top',
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              });

              // Phase 1: Entrance (when to come)
              // Wipes in smoothly from the configured direction and settles by progress 0.35 (where to stop: ~top 55% of viewport)
              tl.fromTo(
                planes,
                isLeft
                  ? { xPercent: -101 }
                  : isRight
                    ? { xPercent: 101 }
                    : { yPercent: 101 },
                {
                  xPercent: 0,
                  yPercent: 0,
                  ease: 'none',
                  duration: 0.35,
                },
                0,
              );

              if (text) {
                tl.fromTo(
                  text,
                  {
                    opacity: 0,
                    x: isLeft ? -45 : isRight ? 45 : 0,
                    y: isLeft || isRight ? 0 : 30,
                  },
                  {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    ease: 'none',
                    duration: 0.35,
                  },
                  0,
                );
              }

              // Phase 2: Resting / Stopped (where to stop)
              // Between progress 0.35 and 0.68, the wall remains completely still, solid, and 100% visible in the viewport.

              // Phase 3: Exit
              // As the wall approaches the fixed header at the top of the viewport (progress 0.68 to 0.94),
              // it cleanly fades out so it never collides with the header or leaves cut-off letters.
              tl.to(
                wall,
                {
                  opacity: 0,
                  ease: 'none',
                  duration: 0.26,
                },
                0.68,
              );
            });

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: '#about',
                  start: 'top 88%',
                  end: 'top 26%',
                  scrub: 0.7,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo('.book-left', { rotateY: 0 }, { rotateY: -76, ease: 'none' }, 0)
              .fromTo('.book-right', { rotateY: 0 }, { rotateY: 76, ease: 'none' }, 0)
              .fromTo(
                '.portrait-wrap',
                { clipPath: 'inset(0 50% 0 50%)' },
                { clipPath: 'inset(0 0% 0 0%)', ease: 'none' },
                0.2,
              )
              .fromTo(
                '.portrait-placeholder',
                { scale: 1.08, yPercent: -4 },
                { scale: 1, yPercent: 4, ease: 'none' },
                0.2,
              );

            gsap.utils.toArray<HTMLElement>('.project-world').forEach((world, index) => {
              const stage = world.querySelector('.project-stage');
              const preview = world.querySelector('.desktop-device');
              const devices = world.querySelectorAll('.tablet-device, .phone-device');
              const labels = world.querySelectorAll('.project-story > *, .project-meta span');
              const origins = [
                { xPercent: 18, yPercent: 0, scale: 0.92, rotateY: -6, opacity: 0.7 },
                { xPercent: 0, yPercent: 18, scale: 0.92, rotateX: 5, opacity: 0.7 },
                { xPercent: -18, yPercent: 0, scale: 0.92, rotateY: 6, opacity: 0.7 },
              ];
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: world,
                    start: 'top 85%',
                    end: 'top 30%',
                    scrub: 0.45,
                    invalidateOnRefresh: true,
                  },
                })
                .fromTo(
                  preview,
                  origins[index % origins.length],
                  { xPercent: 0, yPercent: 0, scale: 1, rotateX: 0, rotateY: -3, opacity: 1, ease: 'none' },
                  0,
                )
                .fromTo(
                  devices,
                  { yPercent: 40, z: -80, opacity: 0.6 },
                  { yPercent: 0, z: 70, opacity: 1, stagger: 0.08, ease: 'none' },
                  0.08,
                )
                .fromTo(
                  labels,
                  { y: 22, opacity: 0.3 },
                  { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
                  0.12,
                )
                .to(stage, { yPercent: -4, ease: 'none' }, 0.6);
            });

            gsap.to('.timeline-fill', {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.experience-layout',
                start: 'top 82%',
                end: 'bottom 45%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
            gsap.utils.toArray<HTMLElement>('.timeline-entry').forEach((entry) => {
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: entry,
                    start: 'top 86%',
                    end: 'top 48%',
                    scrub: 0.4,
                    invalidateOnRefresh: true,
                  },
                })
                .fromTo(
                  entry.querySelector('.journey-year'),
                  { yPercent: 25, scale: 0.92, opacity: 0.3 },
                  { yPercent: 0, scale: 1, opacity: 1, ease: 'none' },
                  0,
                )
                .fromTo(
                  entry.querySelector('.journey-copy'),
                  { x: entry.matches(':nth-child(even)') ? -35 : 35, opacity: 0.4 },
                  { x: 0, opacity: 1, ease: 'none' },
                  0,
                )
                .fromTo(
                  entry.querySelector('h3 span'),
                  { yPercent: 60, opacity: 0.4 },
                  { yPercent: 0, opacity: 1, ease: 'none' },
                  0.05,
                )
                .fromTo(
                  entry.querySelector('p'),
                  { y: 16, opacity: 0.2 },
                  { y: 0, opacity: 1, ease: 'none' },
                  0.08,
                )
                .fromTo(
                  entry.querySelector('.journey-visual'),
                  { clipPath: 'inset(0 25% 0 25%)', scale: 1.04, opacity: 0.5 },
                  { clipPath: 'inset(0 0% 0 0%)', scale: 1, opacity: 1, ease: 'none' },
                  0,
                );
            });

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: '.architecture',
                  start: 'top 82%',
                  end: 'bottom 42%',
                  scrub: 0.65,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo('.architecture-center', { scale: 1.18 }, { scale: 1, ease: 'none' })
              .fromTo(
                '.architecture-orbit',
                { scale: 0.2, rotate: -50, opacity: 0 },
                { scale: 1, rotate: 0, opacity: 1, ease: 'none' },
                '<',
              )
              .fromTo(
                '.architecture-node',
                { scale: 0.6, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.04, ease: 'none' },
                '<.1',
              );

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: '.process-panel',
                  start: 'top 75%',
                  end: 'bottom 35%',
                  scrub: 0.7,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo(
                '.process-note',
                {
                  x: (i: number) => [-60, 45, -25][i],
                  y: (i: number) => [30, -35, 65][i],
                  rotate: (i: number) => [-8, 6, -4][i],
                },
                { x: 0, y: 0, rotate: 0, stagger: 0.05, ease: 'none' },
              )
              .fromTo(
                '.process-frame',
                { scaleX: 0.35, scaleY: 0.55 },
                { scaleX: 1, scaleY: 1, ease: 'none' },
                0.22,
              )
              .fromTo(
                '.process-frame span',
                { scaleX: 0 },
                { scaleX: 1, stagger: 0.08, ease: 'none' },
                0.42,
              )
              .to('.process-note', { opacity: 0.12, scale: 0.8, ease: 'none' }, 0.7);

            gsap.utils.toArray<HTMLElement>('.service-panel').forEach((panel) => {
              gsap.fromTo(
                panel,
                { y: 50, scale: 0.96 },
                {
                  y: 0,
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: panel,
                    start: 'top 92%',
                    end: 'top 62%',
                    scrub: 0.45,
                    invalidateOnRefresh: true,
                  },
                },
              );
            });

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: '#contact',
                  start: 'top 88%',
                  end: 'top 18%',
                  scrub: 0.7,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo(
                '#capabilities',
                { scale: 1 },
                { scale: 0.965, transformOrigin: 'center bottom', ease: 'none' },
                0,
              )
              .fromTo(
                '#contact',
                { clipPath: 'inset(100% 0 0 0)' },
                { clipPath: 'inset(0% 0 0 0)', ease: 'none' },
                0,
              )
              .fromTo('.contact h2', { yPercent: 105 }, { yPercent: 0, ease: 'none' }, 0.35)
              .fromTo(
                '.form-wrap',
                { xPercent: 18, opacity: 0 },
                { xPercent: 0, opacity: 1, ease: 'none' },
                0.42,
              )
              .fromTo(
                '.contact-socials, .availability, .local-time',
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.06, ease: 'none' },
                0.58,
              );
          });

          media.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
            gsap.utils.toArray<HTMLElement>('.device-scene').forEach((scene) =>
              gsap.fromTo(
                scene,
                { xPercent: 10, scale: 0.94 },
                {
                  xPercent: 0,
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: { trigger: scene, start: 'top 90%', end: 'top 55%', scrub: 0.5 },
                },
              ),
            );
          });

          media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
            gsap.utils.toArray<HTMLElement>('.project-world').forEach((world) => {
              const stage = world.querySelector<HTMLElement>('.project-stage');
              if (!stage) return;
              ScrollTrigger.create({
                trigger: world,
                start: 'top top',
                end: '+=42%',
                pin: stage,
                pinSpacing: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              });
            });
            const gallery = document.querySelector<HTMLElement>('.project-gallery');
            const track = document.querySelector<HTMLElement>('.gallery-track');
            if (gallery && track) {
              const distance = () =>
                Math.max(0, track.scrollWidth - innerWidth + 48);
              gsap.to(track, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                  trigger: gallery,
                  start: 'top top',
                  end: () => `+=${distance()}`,
                  scrub: 0.75,
                  pin: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              });
              gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((item, index) =>
                gsap.to(item, {
                  y: index % 2 ? -55 : 45,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: gallery,
                    start: 'top top',
                    end: () => `+=${distance()}`,
                    scrub: true,
                  },
                }),
              );
            }
          });

          let refreshFrame = 0;
          const refresh = () => {
            if (disposed || refreshFrame) return;
            refreshFrame = requestAnimationFrame(() => {
              refreshFrame = 0;
              if (!disposed) ScrollTrigger.refresh();
            });
          };
          document.fonts?.ready.then(refresh);
          window.addEventListener('load', refresh, { once: true });
          const readyFrame = requestAnimationFrame(() => {
            if (!disposed) window.dispatchEvent(new Event('yps:scroll-ready'));
          });
          cleanup = () => {
            window.removeEventListener('load', refresh);
            if (refreshFrame) cancelAnimationFrame(refreshFrame);
            cancelAnimationFrame(readyFrame);
            media.revert();
            ctx.revert();
          };
        }, root);
      },
    );
    return () => {
      disposed = true;
      cleanup();
    };
  }, [root]);
}
