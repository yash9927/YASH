export const motionConfig = {
  ease: {
    enter: 'power4.out',
    cinematic: 'expo.out',
    scrub: 'none',
    reversible: 'power2.inOut',
  },
  duration: {
    ui: 0.28,
    text: 0.76,
    image: 1,
    panel: 1.2,
  },
  breakpoints: {
    desktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
    mobile: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
    motion: '(prefers-reduced-motion: no-preference)',
    reduced: '(prefers-reduced-motion: reduce)',
  },
} as const;

export const scrollDefaults = {
  scrub: 0.7,
  invalidateOnRefresh: true,
} as const;
