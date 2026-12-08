import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { HOME_PAGE, PROJECTS } from '../../constants';
import { STAGGER, revealBody, revealCard, revealHeading, staggerContainer, viewport } from '../../lib/motion';
import { chip, eyebrow, monoLabel, sectionHeading } from '../../lib/styles';
const FeaturedWork = () => {
    const [lead, second] = [...PROJECTS]
        .sort((a, b) => Number(b.featured) - Number(a.featured))
        .slice(0, 2);
    const renderLinks = (p) => (_jsxs("div", { style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--color-rule)',
            paddingTop: 'calc(var(--spacing) * 4)',
            marginTop: 'calc(var(--spacing) * 5)',
            gap: 'calc(var(--spacing) * 3)',
        }, children: [p.liveUrl ? (_jsxs("a", { href: p.liveUrl, target: "_blank", rel: "noopener noreferrer", style: {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'calc(var(--spacing) * 1.5)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-verified)',
                    textDecoration: 'none',
                }, children: [_jsx("span", { className: "status-dot" }), "Live Demo ", _jsx(ExternalLink, { size: 11 })] })) : (_jsx("span", { style: chip, children: p.status || 'In Progress' })), p.githubUrl ? (_jsxs("a", { href: p.githubUrl, target: "_blank", rel: "noopener noreferrer", className: "link-quiet", style: { ...monoLabel, display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing))', textDecoration: 'none' }, children: [_jsx(Github, { size: 12 }), " GitHub"] })) : (_jsx("span", { style: monoLabel, children: "Private client code" }))] }));
    return (_jsx(m.section, { variants: staggerContainer(STAGGER.tight), initial: "hidden", whileInView: "show", viewport: viewport, style: { padding: 'calc(var(--spacing) * 22) 0', borderTop: '1px solid var(--color-rule)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { style: {
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        marginBottom: 'calc(var(--spacing) * 13)',
                        flexWrap: 'wrap',
                        gap: 'calc(var(--spacing) * 3)',
                    }, children: [_jsxs("div", { children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: HOME_PAGE.workEyebrow }), _jsx("h2", { style: { ...sectionHeading, overflow: 'hidden', margin: 0 }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: HOME_PAGE.workHeading }) })] }), _jsx(m.div, { variants: revealBody, children: _jsxs(Link, { to: "/projects", className: "link-quiet", style: {
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 'calc(var(--spacing) * 1.5)',
                                    fontSize: 'var(--text-sm)',
                                    textDecoration: 'none',
                                }, children: [HOME_PAGE.workCta, " ", _jsx(ArrowRight, { size: 13 })] }) })] }), _jsxs("div", { className: "home-pair", children: [_jsxs(m.article, { variants: revealCard(0), className: "home-pair__lead panel", children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 2)' }, children: [_jsx("span", { style: monoLabel, children: lead.num }), _jsxs("div", { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 'calc(var(--spacing) * 1.5)' }, children: [_jsx("span", { style: chip, children: lead.type }), lead.status ? _jsx("span", { style: chip, children: lead.status }) : null] })] }), _jsx("h3", { style: {
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: 'var(--text-lg)',
                                        color: 'var(--color-chalk)',
                                        lineHeight: 1.3,
                                        margin: 'calc(var(--spacing) * 4) 0 calc(var(--spacing) * 2)',
                                    }, children: lead.title }), _jsx("p", { style: {
                                        fontSize: 'var(--text-sm)',
                                        color: 'var(--color-chalk-2)',
                                        lineHeight: 1.7,
                                        maxWidth: '58ch',
                                        margin: 0,
                                    }, children: lead.description }), _jsx("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--spacing) * 1.5)', marginTop: 'calc(var(--spacing) * 5)' }, children: lead.tags.map((t) => (_jsx("span", { style: chip, children: t.label }, t.label))) }), renderLinks(lead)] }), _jsxs(m.article, { variants: revealCard(1), className: "home-pair__second panel", children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 2)' }, children: [_jsx("span", { style: monoLabel, children: second.num }), _jsx("span", { style: chip, children: second.type })] }), _jsx("h3", { style: {
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: 'var(--text-lg)',
                                        color: 'var(--color-chalk)',
                                        lineHeight: 1.3,
                                        margin: 'calc(var(--spacing) * 4) 0 calc(var(--spacing) * 2)',
                                    }, children: second.title }), _jsx("p", { style: { fontSize: 'var(--text-sm)', color: 'var(--color-chalk-2)', lineHeight: 1.7, margin: 0 }, children: second.description }), renderLinks(second)] })] })] }) }));
};
export default FeaturedWork;
