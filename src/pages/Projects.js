import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Github } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import { PROJECTS, PROJECTS_PAGE } from '../constants';
import { DURATION, EASE, STAGGER, revealBody, revealHeading, revealRule, staggerContainer, viewport, } from '../lib/motion';
import { chip, eyebrow, monoLabel } from '../lib/styles';
const MotionLink = m.create(Link);
const VISIBLE_TAGS = 3;
// "React 19" and "React Router" both count as React; "Django REST" counts as Django.
const usesStack = (p, stack) => p.tags.some((t) => t.label.toLowerCase().startsWith(stack.toLowerCase()));
const typeAxis = [...new Set(PROJECTS.map((p) => p.type))];
const statusAxis = [...new Set(PROJECTS.map((p) => p.status))];
const stackAxis = PROJECTS_PAGE.stackFilters.filter((s) => PROJECTS.some((p) => usesStack(p, s)));
const typeName = (t) => PROJECTS_PAGE.typeNames[t] ?? t;
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
const toggle = (set, value) => {
    const next = new Set(set);
    if (next.has(value))
        next.delete(value);
    else
        next.add(value);
    return next;
};
const ProjectCard = ({ project, index, wide }) => {
    const extra = project.tags.length - VISIBLE_TAGS;
    const detailHref = project.slug ? `/projects/${project.slug}` : null;
    const externalHref = project.liveUrl ?? project.githubUrl;
    const isLive = project.status === 'live';
    const body = (_jsxs(_Fragment, { children: [_jsxs("div", { className: "pj-card__main", children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }, children: [_jsx("span", { style: monoLabel, children: project.num }), _jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 2)' }, children: [project.badge ? (_jsx("span", { style: { ...chip, color: 'var(--color-signal)', borderColor: 'var(--color-signal)' }, children: project.badge })) : null, _jsx("span", { className: isLive ? 'status-dot' : 'status-dot status-dot--idle', title: project.status })] })] }), _jsx("h2", { className: "pj-clamp-2", style: {
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: 'var(--text-lg)',
                            color: 'var(--color-chalk)',
                            lineHeight: 1.3,
                            minHeight: '2.6em',
                            margin: 'calc(var(--spacing) * 4) 0 calc(var(--spacing) * 2)',
                        }, children: project.title }), _jsx("p", { className: "pj-clamp-4", style: { fontSize: 'var(--text-sm)', color: 'var(--color-chalk-2)', lineHeight: 1.7, margin: 0 }, children: project.description })] }), _jsxs("div", { className: "pj-card__side", children: [_jsx("div", { style: { flex: 1 } }), _jsxs("div", { className: "pj-tags", children: [project.tags.slice(0, wide ? undefined : VISIBLE_TAGS).map((t) => (_jsx("span", { style: chip, children: t.label }, t.label))), !wide && extra > 0 ? _jsxs("span", { style: { ...chip, color: 'var(--color-chalk-3)' }, children: ["+", extra] }) : null] }), _jsxs("div", { style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 'calc(var(--spacing) * 3)',
                            borderTop: '1px solid var(--color-rule)',
                            paddingTop: 'calc(var(--spacing) * 4)',
                            marginTop: 'calc(var(--spacing) * 4)',
                        }, children: [project.liveUrl ? (_jsxs("span", { style: {
                                    ...monoLabel,
                                    color: 'var(--color-verified)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 'calc(var(--spacing) * 1.5)',
                                }, children: [PROJECTS_PAGE.viewLive, " ", _jsx(ExternalLink, { size: 11 })] })) : (_jsx("span", { style: monoLabel, children: PROJECTS_PAGE.viewPending })), _jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 2)' }, children: [project.githubUrl ? (_jsx("span", { style: { ...monoLabel, display: 'inline-flex', alignItems: 'center' }, children: _jsx(Github, { size: 12 }) })) : null, detailHref ? (_jsx(ArrowRight, { className: "pj-card__go", size: 13, "aria-hidden": "true" })) : (_jsx(ArrowUpRight, { className: "pj-card__go", size: 13, "aria-hidden": "true" }))] })] })] })] }));
    const motionProps = {
        initial: { opacity: 0, y: 20 },
        whileInView: {
            opacity: 1,
            y: 0,
            transition: { duration: DURATION.enter, ease: EASE, delay: Math.min(index, 5) * STAGGER.tight },
        },
        viewport,
        className: wide ? 'panel pj-card pj-card--wide' : 'panel pj-card',
    };
    if (detailHref) {
        return (_jsx(MotionLink, { ...motionProps, to: detailHref, children: body }));
    }
    return externalHref ? (_jsx(m.a, { ...motionProps, href: externalHref, target: "_blank", rel: "noopener noreferrer", children: body })) : (_jsx(m.article, { ...motionProps, children: body }));
};
const Projects = () => {
    const [types, setTypes] = useState(new Set());
    const [stacks, setStacks] = useState(new Set());
    const [statuses, setStatuses] = useState(new Set());
    const active = types.size + stacks.size + statuses.size > 0;
    const filtered = useMemo(() => PROJECTS.filter((p) => {
        if (types.size && !types.has(p.type))
            return false;
        if (statuses.size && !statuses.has(p.status))
            return false;
        if (stacks.size && ![...stacks].some((s) => usesStack(p, s)))
            return false;
        return true;
    }), [types, stacks, statuses]);
    const countFor = useMemo(() => {
        const matches = (p, t, st, s) => {
            if (t.size && !t.has(p.type))
                return false;
            if (s.size && !s.has(p.status))
                return false;
            if (st.size && ![...st].some((stack) => usesStack(p, stack)))
                return false;
            return true;
        };
        return {
            type: (t) => PROJECTS.filter((p) => matches(p, new Set([t]), stacks, statuses)).length,
            stack: (s) => PROJECTS.filter((p) => matches(p, types, new Set([s]), statuses)).length,
            status: (s) => PROJECTS.filter((p) => matches(p, types, stacks, new Set([s]))).length,
        };
    }, [types, stacks, statuses]);
    const reset = () => {
        setTypes(new Set());
        setStacks(new Set());
        setStatuses(new Set());
    };
    return (_jsxs("div", { style: { minHeight: '100svh' }, children: [_jsx(PageMeta, { path: "/projects" }), _jsx(m.section, { variants: staggerContainer(STAGGER.loose, 0.05), initial: "hidden", animate: "show", style: { paddingTop: 'calc(var(--spacing) * 16)', paddingBottom: 'calc(var(--spacing) * 10)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }, children: PROJECTS_PAGE.eyebrow }), _jsx("h1", { style: {
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                                color: 'var(--color-chalk)',
                                letterSpacing: '-0.035em',
                                lineHeight: 1.03,
                                margin: '0 0 calc(var(--spacing) * 4)',
                                overflow: 'hidden',
                            }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: PROJECTS_PAGE.heading }) }), _jsx(m.p, { variants: revealBody, style: {
                                fontSize: 'clamp(var(--text-sm), 3.6vw, var(--text-base))',
                                color: 'var(--color-chalk-2)',
                                maxWidth: '62ch',
                                lineHeight: 1.75,
                                margin: 0,
                            }, children: PROJECTS_PAGE.intro })] }) }), _jsx("section", { style: { paddingBottom: 'calc(var(--spacing) * 25)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.div, { "aria-hidden": "true", variants: revealRule, initial: "hidden", whileInView: "show", viewport: viewport, style: {
                                height: '1px',
                                background: 'var(--color-rule)',
                                transformOrigin: 'left',
                                margin: '0 0 calc(var(--spacing) * 7)',
                            } }), _jsxs("div", { className: "pj-filters", children: [_jsxs("div", { className: "pj-axis", role: "group", "aria-label": PROJECTS_PAGE.typeAxisLabel, children: [_jsx("span", { className: "pj-axis__label", "aria-hidden": "true", children: PROJECTS_PAGE.typeAxisLabel }), _jsx("button", { type: "button", className: "pj-toggle", "aria-pressed": types.size === 0, onClick: () => setTypes(new Set()), children: PROJECTS_PAGE.allLabel }), typeAxis.map((t) => {
                                            const n = countFor.type(t);
                                            const on = types.has(t);
                                            return (_jsxs("button", { type: "button", className: "pj-toggle", "aria-pressed": on, disabled: !on && n === 0, title: !on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined, onClick: () => setTypes((prev) => toggle(prev, t)), children: [on ? _jsx(Check, { size: 13, "aria-hidden": "true" }) : null, typeName(t)] }, t));
                                        })] }), _jsxs("div", { className: "pj-axis", role: "group", "aria-label": PROJECTS_PAGE.stackAxisLabel, children: [_jsx("span", { className: "pj-axis__label", "aria-hidden": "true", children: PROJECTS_PAGE.stackAxisLabel }), _jsx("button", { type: "button", className: "pj-toggle", "aria-pressed": stacks.size === 0, onClick: () => setStacks(new Set()), children: PROJECTS_PAGE.allLabel }), stackAxis.map((s) => {
                                            const n = countFor.stack(s);
                                            const on = stacks.has(s);
                                            return (_jsxs("button", { type: "button", className: "pj-toggle", "aria-pressed": on, disabled: !on && n === 0, title: !on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined, onClick: () => setStacks((prev) => toggle(prev, s)), children: [on ? _jsx(Check, { size: 13, "aria-hidden": "true" }) : null, s] }, s));
                                        })] }), statusAxis.length > 1 ? (_jsxs("div", { className: "pj-axis", role: "group", "aria-label": PROJECTS_PAGE.statusAxisLabel, children: [_jsx("span", { className: "pj-axis__label", "aria-hidden": "true", children: PROJECTS_PAGE.statusAxisLabel }), _jsx("button", { type: "button", className: "pj-toggle", "aria-pressed": statuses.size === 0, onClick: () => setStatuses(new Set()), children: PROJECTS_PAGE.allLabel }), statusAxis.map((s) => {
                                            const n = countFor.status(s);
                                            const on = statuses.has(s);
                                            return (_jsxs("button", { type: "button", className: "pj-toggle", "aria-pressed": on, disabled: !on && n === 0, title: !on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined, onClick: () => setStatuses((prev) => toggle(prev, s)), children: [on ? _jsx(Check, { size: 13, "aria-hidden": "true" }) : null, s] }, s));
                                        })] })) : null] }), _jsxs("div", { className: "pj-results", children: [_jsx("p", { style: { margin: 0 }, "aria-live": "polite", children: active
                                        ? fill(PROJECTS_PAGE.countSome, { shown: filtered.length, total: PROJECTS.length })
                                        : fill(PROJECTS_PAGE.countAll, { total: PROJECTS.length }) }), active ? (_jsx("button", { type: "button", className: "pj-clear", onClick: reset, children: PROJECTS_PAGE.resetLabel })) : null] }), filtered.length > 0 ? (_jsx("div", { className: "pj-grid", children: filtered.map((p, i) => (_jsx(ProjectCard, { project: p, index: i, wide: filtered.length % 2 === 1 && i === filtered.length - 1 }, p.id))) })) : (_jsxs("div", { className: "pj-empty", children: [_jsx("p", { style: { ...monoLabel, color: 'var(--color-chalk)', marginBottom: 'calc(var(--spacing) * 3)' }, children: PROJECTS_PAGE.emptyHeading }), _jsx("p", { style: {
                                        fontSize: 'var(--text-sm)',
                                        color: 'var(--color-chalk-2)',
                                        maxWidth: '46ch',
                                        margin: '0 auto calc(var(--spacing) * 6)',
                                        lineHeight: 1.7,
                                    }, children: PROJECTS_PAGE.emptyBody }), _jsx("button", { type: "button", className: "pj-clear", onClick: reset, children: PROJECTS_PAGE.resetLabel })] }))] }) })] }));
};
export default Projects;
