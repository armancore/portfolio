import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BENTO_SKILLS, HOME_PAGE } from '../../constants';
import { STAGGER, revealBody, revealCard, revealHeading, revealRule, staggerContainer, viewport } from '../../lib/motion';
import { eyebrow, sectionHeading } from '../../lib/styles';
const Skills = () => (_jsx(m.section, { variants: staggerContainer(STAGGER.tight), initial: "hidden", whileInView: "show", viewport: viewport, style: { padding: 'calc(var(--spacing) * 22) 0', borderTop: '1px solid var(--color-rule)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: HOME_PAGE.skillsEyebrow }), _jsx("h2", { style: { ...sectionHeading, overflow: 'hidden', margin: 0 }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: HOME_PAGE.skillsHeading }) }), _jsx(m.div, { "aria-hidden": "true", variants: revealRule, style: {
                    height: '1px',
                    background: 'var(--color-rule)',
                    transformOrigin: 'left',
                    margin: 'calc(var(--spacing) * 6) 0 0',
                } }), _jsx("div", { className: "home-band", children: BENTO_SKILLS.map((s, i) => (_jsxs(m.div, { variants: revealCard(i), className: "home-band__cell", children: [_jsx("h3", { style: {
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: 'var(--text-lg)',
                                color: 'var(--color-chalk)',
                                margin: '0 0 calc(var(--spacing) * 2)',
                            }, children: s.title }), _jsx("p", { style: { fontSize: 'var(--text-sm)', color: 'var(--color-chalk-2)', lineHeight: 1.65, margin: 0 }, children: s.desc })] }, s.title))) }), _jsx(m.div, { variants: revealBody, style: { marginTop: 'calc(var(--spacing) * 8)' }, children: _jsxs(Link, { to: "/about", className: "link-quiet", style: { display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 2)', fontSize: 'var(--text-sm)', textDecoration: 'none' }, children: [HOME_PAGE.skillsCta, " ", _jsx(ArrowRight, { size: 13 })] }) })] }) }));
export default Skills;
