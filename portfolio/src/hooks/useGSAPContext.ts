import { useEffect, useRef, type RefObject } from 'react';

type Setup = (
  gsap: typeof import('gsap').default,
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger,
) => void | (() => void);

export function useGSAPContext(root: RefObject<HTMLElement | null>, setup: Setup) {
  const setupRef = useRef(setup);
  setupRef.current = setup;
  useEffect(() => {
    if (!root.current) return;
    let disposed = false;
    let teardown = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (disposed || !root.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          teardown = setupRef.current(gsap, ScrollTrigger) ?? (() => {});
        }, root);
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
        const previous = teardown;
        teardown = () => {
          window.removeEventListener('load', refresh);
          if (refreshFrame) cancelAnimationFrame(refreshFrame);
          previous();
          context.revert();
        };
      },
    );
    return () => {
      disposed = true;
      teardown();
    };
  }, [root]);
}
