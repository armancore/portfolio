import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOME_PAGE, PERSONAL_INFO } from '../../constants';
import { STAGGER, revealBody, staggerContainer } from '../../lib/motion';
import { eyebrow } from '../../lib/styles';
import HeroXray from './HeroXray';
const Hero = () => (_jsx("section", { className: "xray-section", style: { position: 'relative' }, children: _jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full", style: { position: 'relative', zIndex: 2 }, children: _jsxs("div", { className: "xray-grid", children: [_jsxs(m.div, { variants: staggerContainer(STAGGER.loose, 0.05), initial: false, animate: "show", children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: HOME_PAGE.heroEyebrow }), _jsxs(m.h1, { variants: revealBody, className: "hero-title", style: {
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                                letterSpacing: '-0.035em',
                                lineHeight: 1.0,
                                color: 'var(--color-chalk)',
                                margin: '0 0 calc(var(--spacing) * 8)',
                            }, children: [HOME_PAGE.heroGreeting, " ", PERSONAL_INFO.name.replace(' ', ' ')] }), _jsx(m.p, { variants: revealBody, style: {
                                fontSize: 'var(--text-lg)',
                                color: 'var(--color-chalk-2)',
                                lineHeight: 1.7,
                                maxWidth: '48ch',
                                marginBottom: 'calc(var(--spacing) * 10)',
                            }, children: PERSONAL_INFO.intro }), _jsxs(m.div, { variants: revealBody, className: "hero-actions", children: [_jsxs(Link, { to: "/projects", className: "hero-action hero-action--primary", children: [HOME_PAGE.viewProjects, _jsx(ArrowRight, { className: "hero-action__arrow", size: 15, "aria-hidden": "true" })] }), _jsx(Link, { to: "/contact", className: "hero-action hero-action--secondary", children: HOME_PAGE.contactMe })] })] }), _jsx("div", { style: { width: '100%', display: 'flex', justifyContent: 'center' }, children: _jsx(HeroXray, {}) })] }) }) }));
export default Hero;
