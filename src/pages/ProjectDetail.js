import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useParams } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import NotFound from './NotFound';
import { PROJECTS, PROJECT_DETAIL } from '../constants';
import { PROJECT_WRITEUPS } from '../constants/writeups';
import { STAGGER, revealBody, revealHeading, staggerContainer } from '../lib/motion';
import { chip, eyebrow, monoLabel, primaryAction, secondaryAction } from '../lib/styles';
const ProjectDetail = () => {
    const { slug } = useParams();
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project)
        return _jsx(NotFound, {});
    const writeup = PROJECT_WRITEUPS[project.slug ?? ''] ?? [];
    return (_jsxs("div", { style: { minHeight: '100svh' }, children: [_jsx(PageMeta, { path: `/projects/${project.slug}` }), _jsx(m.section, { variants: staggerContainer(STAGGER.loose, 0.05), initial: "hidden", animate: "show", style: {
                    paddingTop: 'calc(var(--spacing) * 16)',
                    paddingBottom: 'calc(var(--spacing) * 20)',
                }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.div, { variants: revealBody, style: { marginBottom: 'calc(var(--spacing) * 8)' }, children: _jsxs(Link, { to: "/projects", className: "link-quiet", style: {
                                    ...monoLabel,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 'calc(var(--spacing) * 2)',
                                    textDecoration: 'none',
                                }, children: [_jsx(ArrowLeft, { size: 13, "aria-hidden": "true" }), PROJECT_DETAIL.back] }) }), _jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }, children: project.num }), _jsx("h1", { style: {
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: 'clamp(2.4rem, 6vw, 4.6rem)',
                                color: 'var(--color-chalk)',
                                letterSpacing: '-0.035em',
                                lineHeight: 1.03,
                                margin: 0,
                                overflow: 'hidden',
                            }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: project.title }) }), _jsxs(m.div, { variants: revealBody, className: "project-layout", children: [_jsx("p", { className: "project-layout__lead", style: {
                                        fontSize: 'var(--text-lg)',
                                        color: 'var(--color-chalk)',
                                        lineHeight: 1.65,
                                        maxWidth: '62ch',
                                        margin: 0,
                                    }, children: project.longDescription }), _jsx("aside", { className: "project-layout__aside", "aria-label": PROJECT_DETAIL.factsLabel, children: _jsxs("div", { className: "panel project-facts", children: [_jsxs("div", { style: { display: 'grid', gap: 'calc(var(--spacing) * 3)', marginBottom: 'calc(var(--spacing) * 6)' }, children: [project.liveUrl ? (_jsxs("a", { href: project.liveUrl, target: "_blank", rel: "noopener noreferrer", style: primaryAction, children: [PROJECT_DETAIL.viewLive, " ", _jsx(ExternalLink, { size: 14, "aria-hidden": "true" })] })) : (_jsx("span", { style: monoLabel, children: PROJECT_DETAIL.notDeployed })), project.githubUrl ? (_jsxs("a", { href: project.githubUrl, target: "_blank", rel: "noopener noreferrer", className: "btn-quiet", style: secondaryAction, children: [_jsx(Github, { size: 14, "aria-hidden": "true" }), " ", PROJECT_DETAIL.viewSource] })) : (_jsx("span", { style: { ...monoLabel, textAlign: 'center' }, children: PROJECT_DETAIL.privateSource }))] }), _jsxs("dl", { style: { margin: 0 }, children: [_jsxs("div", { className: "project-facts__row", style: { display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }, children: [_jsx("dt", { style: monoLabel, children: PROJECT_DETAIL.typeLabel }), _jsx("dd", { style: { margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-chalk)' }, children: project.type })] }), _jsxs("div", { className: "project-facts__row", style: { display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }, children: [_jsx("dt", { style: monoLabel, children: PROJECT_DETAIL.statusLabel }), _jsxs("dd", { style: {
                                                                    margin: 0,
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    gap: 'calc(var(--spacing) * 2)',
                                                                    fontSize: 'var(--text-sm)',
                                                                    color: 'var(--color-chalk)',
                                                                }, children: [_jsx("span", { className: project.status === 'live' ? 'status-dot' : 'status-dot status-dot--idle', "aria-hidden": "true" }), project.status] })] }), _jsxs("div", { className: "project-facts__row", children: [_jsx("dt", { style: { ...monoLabel, marginBottom: 'calc(var(--spacing) * 3)' }, children: PROJECT_DETAIL.stackLabel }), _jsx("dd", { style: { margin: 0 }, children: _jsx("ul", { style: { display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--spacing) * 1.5)', listStyle: 'none', margin: 0, padding: 0 }, children: project.tags.map((t) => (_jsx("li", { style: chip, children: t.label }, t.label))) }) })] })] }), project.badge ? (_jsx("p", { style: { ...chip, color: 'var(--color-signal)', borderColor: 'var(--color-signal)', margin: 'calc(var(--spacing) * 5) 0 0' }, children: project.badge })) : null] }) }), writeup.length > 0 ? (_jsx("div", { className: "project-layout__body", style: { maxWidth: '66ch' }, children: writeup.map((section) => (_jsxs("section", { className: "project-section", children: [_jsx("h2", { style: {
                                                    fontFamily: 'var(--font-display)',
                                                    fontWeight: 700,
                                                    fontSize: 'var(--text-xl)',
                                                    color: 'var(--color-chalk)',
                                                    letterSpacing: '-0.02em',
                                                    lineHeight: 1.25,
                                                    margin: '0 0 calc(var(--spacing) * 4)',
                                                }, children: section.heading }), section.paragraphs.map((text) => (_jsx("p", { style: {
                                                    fontSize: 'var(--text-base)',
                                                    color: 'var(--color-chalk-2)',
                                                    lineHeight: 1.75,
                                                    margin: '0 0 calc(var(--spacing) * 4)',
                                                }, children: text }, text.slice(0, 40))))] }, section.heading))) })) : null] })] }) })] }));
};
export default ProjectDetail;
