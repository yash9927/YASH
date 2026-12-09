import { useEffect, useRef } from 'react';

export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !root.current ||
      !matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches
    )
      return;
    const element = root.current;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let box = element.getBoundingClientRect();
    let geometryDirty = false;
    const updateGeometry = () => {
      geometryDirty = true;
    };
    const update = () => {
      if (geometryDirty) {
        box = element.getBoundingClientRect();
        geometryDirty = false;
      }
      element.style.setProperty('--tilt-x', `${((pointerY - box.top) / box.height - 0.5) * -2}deg`);
      element.style.setProperty(
        '--tilt-y',
        `${((pointerX - box.left) / box.width - 0.5) * 2.5}deg`,
      );
      frame = 0;
    };
    const move = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const leave = () => {
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
    };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    addEventListener('resize', updateGeometry, { passive: true });
    addEventListener('scroll', updateGeometry, { passive: true });
    const observer = new ResizeObserver(updateGeometry);
    observer.observe(element);
    return () => {
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
      removeEventListener('resize', updateGeometry);
      removeEventListener('scroll', updateGeometry);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={root}
      className="workspace"
      aria-label="Development workflow: code becoming a responsive interface"
    >
      <div className="workspace-stage">
        <div className="workspace-panel workspace-code">
          <div className="panel-label">
            <span>01 / CODE</span>
            <span>App.tsx</span>
          </div>
          <pre>
            <i>01</i> <b>const</b> craft = {'{'}
            {`\n`}
            <i>02</i> responsive: <em>true</em>,{`\n`}
            <i>03</i> accessible: <em>true</em>,{`\n`}
            <i>04</i> details: <em>'intentional'</em>
            {`\n`}
            <i>05</i> {'}'}
          </pre>
        </div>
        <div className="workspace-panel workspace-wire">
          <div className="panel-label">
            <span>02 / STRUCTURE</span>
            <span>12 col grid</span>
          </div>
          <div className="wire-grid">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="cursor-path">
            ↗ <small>layout pass</small>
          </span>
        </div>
        <div className="workspace-panel workspace-product">
          <div className="browser-chrome">
            <i />
            <i />
            <i />
            <span>yps.lab / preview</span>
          </div>
          <div className="product-ui">
            <small>BUILDING / BETTER WEB</small>
            <strong>
              Ideas become
              <br />
              interfaces.
            </strong>
            <div className="product-modules">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
        <div className="viewport-card">
          <span>MOBILE</span>
          <strong>390</strong>
          <i />
        </div>
        <div className="deploy-signal">
          <i /> DEPLOY / READY
        </div>
      </div>
      <div className="workspace-caption">
        <span>IDEA</span>
        <i />
        <span>CODE</span>
        <i />
        <span>INTERFACE</span>
        <i />
        <span>LAUNCH</span>
      </div>
    </div>
  );
}
