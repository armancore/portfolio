import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useCollapseOnScroll from '../../hooks/useCollapseOnScroll';
// Four-point star shared with the favicons and the GitHub profile header.
const STAR_PATH = 'M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z';
// The orbit: a tilted ellipse around the A, traced clockwise from its right end.
const ORBIT_PATH = 'M46 0 A46 14 0 1 1 -46 0 A46 14 0 1 1 46 0';
const Orbit = ({ side, svgRef }) => (_jsx("svg", { ref: svgRef, className: `arman-logo__orbit arman-logo__orbit--${side}`, viewBox: "-50 -20 100 40", focusable: "false", children: _jsxs("g", { transform: "rotate(-14)", children: [_jsx("ellipse", { className: "arman-logo__ring", rx: "46", ry: "14" }), _jsxs("g", { children: [_jsx("animateMotion", { dur: "6s", begin: "0s", repeatCount: "indefinite", path: ORBIT_PATH }), _jsx("path", { d: STAR_PATH, transform: "translate(-10 -10) scale(0.833)", fill: "currentColor" })] })] }) }));
// "ARMAN✦" on load. Scrolling down folds the name to "A" and the star drops into an orbit
// around it; scrolling up spins the orbit out and the name unfolds again.
const ArmanLogo = ({ name = 'Arman', accentColor = 'var(--color-signal-mark)', collapseAfter = 40, }) => {
    const collapsed = useCollapseOnScroll(collapseAfter);
    const restRef = useRef(null);
    const backRef = useRef(null);
    const frontRef = useRef(null);
    const [restWidth, setRestWidth] = useState(null);
    // scrollWidth reports the full content width even while the part is clipped to 0.
    useLayoutEffect(() => {
        let cancelled = false;
        const measure = () => {
            if (!cancelled)
                setRestWidth(restRef.current?.scrollWidth ?? 0);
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
            if (!svg?.pauseAnimations)
                continue;
            if (collapsed && !reduced)
                svg.unpauseAnimations();
            else
                svg.pauseAnimations();
        }
    }, [collapsed]);
    // Before measuring, the rest stays at its natural width so SSR markup matches the first paint.
    const restMax = collapsed ? '0px' : restWidth === null ? 'none' : `${restWidth}px`;
    return (_jsxs("span", { role: "img", "aria-label": name, className: "arman-logo", "data-collapsed": collapsed || undefined, "data-ready": restWidth !== null ? true : undefined, style: { '--logo-accent': accentColor }, children: [_jsxs("span", { "aria-hidden": "true", className: "arman-logo__initial", children: [name.charAt(0), _jsx(Orbit, { side: "back", svgRef: backRef }), _jsx(Orbit, { side: "front", svgRef: frontRef })] }), _jsx("span", { ref: restRef, "aria-hidden": "true", className: "arman-logo__part arman-logo__rest", style: { maxWidth: restMax }, children: name.slice(1) }), _jsx("svg", { "aria-hidden": "true", className: "arman-logo__star", viewBox: "0 0 24 24", focusable: "false", children: _jsx("path", { d: STAR_PATH, fill: "currentColor" }) })] }));
};
export default ArmanLogo;
