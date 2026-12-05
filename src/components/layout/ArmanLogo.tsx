import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useCollapseOnScroll from '../../hooks/useCollapseOnScroll';

type ArmanLogoProps = {
  name?: string;
  accentColor?: string;
  collapseAfter?: number;
};

// Four-point star shared with the favicons and the GitHub profile header.
const STAR_PATH = 'M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z';
// The orbit: a tilted ellipse around the A, traced clockwise from its right end.
const ORBIT_PATH = 'M46 0 A46 14 0 1 1 -46 0 A46 14 0 1 1 46 0';

type OrbitProps = { side: 'back' | 'front'; svgRef: React.Ref<SVGSVGElement> };

const Orbit = ({ side, svgRef }: OrbitProps) => (
  <svg
    ref={svgRef}
    className={`arman-logo__orbit arman-logo__orbit--${side}`}
    viewBox="-50 -20 100 40"
    focusable="false"
  >
    <g transform="rotate(-14)">
      <ellipse className="arman-logo__ring" rx="46" ry="14" />
      <g>
        <animateMotion dur="6s" begin="0s" repeatCount="indefinite" path={ORBIT_PATH} />
        <path d={STAR_PATH} transform="translate(-10 -10) scale(0.833)" fill="currentColor" />
      </g>
    </g>
  </svg>
);

// "ARMAN✦" on load. Scrolling down folds the name to "A" and the star drops into an orbit
// around it; scrolling up spins the orbit out and the name unfolds again.
const ArmanLogo = ({
  name = 'Arman',
  accentColor = 'var(--color-signal-mark)',
  collapseAfter = 40,
}: ArmanLogoProps) => {
  const collapsed = useCollapseOnScroll(collapseAfter);
  const restRef = useRef<HTMLSpanElement>(null);
  const backRef = useRef<SVGSVGElement>(null);
  const frontRef = useRef<SVGSVGElement>(null);
  const [restWidth, setRestWidth] = useState<number | null>(null);

  // scrollWidth reports the full content width even while the part is clipped to 0.
  useLayoutEffect(() => {
    let cancelled = false;
    const measure = () => {
      if (!cancelled) setRestWidth(restRef.current?.scrollWidth ?? 0);
    };

    measure();
    document.fonts?.ready.then(measure);
    return () => {
      cancelled = true;
    };
  }, [name]);

  // The orbiting star only runs while the orbit is showing, and never under reduced motion.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const svg of [backRef.current, frontRef.current]) {
      if (!svg?.pauseAnimations) continue;
      if (collapsed && !reduced) svg.unpauseAnimations();
      else svg.pauseAnimations();
    }
  }, [collapsed]);

  // Before measuring, the rest stays at its natural width so SSR markup matches the first paint.
  const restMax = collapsed ? '0px' : restWidth === null ? 'none' : `${restWidth}px`;

  return (
    <span
      role="img"
      aria-label={name}
      className="arman-logo"
      data-collapsed={collapsed || undefined}
      data-ready={restWidth !== null ? true : undefined}
      style={{ '--logo-accent': accentColor } as React.CSSProperties}
    >
      <span aria-hidden="true" className="arman-logo__initial">
        {name.charAt(0)}
        {/* Drawn twice: the far half passes behind the A, the near half in front of it. */}
        <Orbit side="back" svgRef={backRef} />
        <Orbit side="front" svgRef={frontRef} />
      </span>
      <span
        ref={restRef}
        aria-hidden="true"
        className="arman-logo__part arman-logo__rest"
        style={{ maxWidth: restMax }}
      >
        {name.slice(1)}
      </span>
      <svg aria-hidden="true" className="arman-logo__star" viewBox="0 0 24 24" focusable="false">
        <path d={STAR_PATH} fill="currentColor" />
      </svg>
    </span>
  );
};

export default ArmanLogo;
