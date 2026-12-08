import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { m } from 'motion/react';
import PageMeta from '../components/seo/PageMeta';
import { NOT_FOUND_COPY } from '../constants';
import { STAGGER, revealBody, revealHeading, revealRule, staggerContainer } from '../lib/motion';
import { eyebrow, primaryAction } from '../lib/styles';
const NotFound = () => (_jsxs("div", { style: { minHeight: '100svh' }, children: [_jsx(PageMeta, { path: "/404" }), _jsx(m.section, { variants: staggerContainer(STAGGER.loose, 0.05), initial: "hidden", animate: "show", style: {
                paddingTop: 'calc(var(--spacing) * 20)',
                paddingBottom: 'calc(var(--spacing) * 25)',
            }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }, children: NOT_FOUND_COPY.label }), _jsx("h1", { style: {
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                            color: 'var(--color-chalk)',
                            letterSpacing: '-0.035em',
                            lineHeight: 1.03,
                            margin: '0 0 calc(var(--spacing) * 5)',
                            overflow: 'hidden',
                        }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: NOT_FOUND_COPY.heading }) }), _jsx(m.p, { variants: revealBody, style: {
                            fontSize: 'var(--text-base)',
                            color: 'var(--color-chalk-2)',
                            lineHeight: 1.8,
                            maxWidth: '52ch',
                            margin: 0,
                        }, children: NOT_FOUND_COPY.body }), _jsx(m.div, { "aria-hidden": "true", variants: revealRule, style: {
                            height: '1px',
                            background: 'var(--color-rule)',
                            transformOrigin: 'left',
                            margin: 'calc(var(--spacing) * 10) 0',
                        } }), _jsx(m.div, { variants: revealBody, children: _jsxs(Link, { to: "/", style: primaryAction, children: [_jsx(ArrowLeft, { size: 15, "aria-hidden": "true" }), NOT_FOUND_COPY.cta] }) })] }) })] }));
export default NotFound;
