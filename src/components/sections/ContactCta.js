import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOME_PAGE } from '../../constants';
import { STAGGER, revealBody, revealHeading, revealRule, staggerContainer, viewport } from '../../lib/motion';
import { eyebrow, primaryAction } from '../../lib/styles';
const ContactCta = () => (_jsx(m.section, { variants: staggerContainer(STAGGER.loose), initial: "hidden", whileInView: "show", viewport: viewport, style: { padding: 'calc(var(--spacing) * 22) 0', borderTop: '1px solid var(--color-rule)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", style: { textAlign: 'center' }, children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 4)' }, children: HOME_PAGE.ctaEyebrow }), _jsx("h2", { style: {
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(var(--text-2xl), 5vw, var(--text-4xl))',
                    color: 'var(--color-chalk)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.12,
                    overflow: 'hidden',
                    margin: 0,
                }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: HOME_PAGE.ctaHeading }) }), _jsx(m.p, { variants: revealBody, style: {
                    fontSize: 'var(--text-base)',
                    color: 'var(--color-chalk-2)',
                    maxWidth: '46ch',
                    margin: 'calc(var(--spacing) * 4) auto calc(var(--spacing) * 9)',
                    lineHeight: 1.8,
                }, children: HOME_PAGE.ctaBody }), _jsx(m.div, { variants: revealBody, children: _jsxs(Link, { to: "/contact", style: { ...primaryAction, padding: 'calc(var(--spacing) * 3.5) calc(var(--spacing) * 7)' }, children: [HOME_PAGE.ctaAction, " ", _jsx(ArrowRight, { size: 15 })] }) }), _jsx(m.div, { "aria-hidden": "true", variants: revealRule, style: {
                    height: '1px',
                    background: 'var(--color-rule)',
                    transformOrigin: 'center',
                    marginTop: 'calc(var(--spacing) * 14)',
                } })] }) }));
export default ContactCta;
