import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import { ABOUT_PAGE, SKILLS } from '../constants';
import { STAGGER, revealBody, revealCard, revealHeading, revealRule, staggerContainer, viewport, } from '../lib/motion';
import { chip, eyebrow, primaryAction, sectionHeading } from '../lib/styles';
const PROSE = '62ch';
const sectionInner = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const Heading = ({ children }) => (_jsx("h2", { style: { ...sectionHeading, overflow: 'hidden', margin: 0 }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: children }) }));
const Rule = () => (_jsx(m.div, { "aria-hidden": "true", variants: revealRule, style: {
        height: '1px',
        background: 'var(--color-rule)',
        transformOrigin: 'left',
        margin: 'calc(var(--spacing) * 5) 0 calc(var(--spacing) * 11)',
    } }));
const Section = ({ children, pad, first = false, }) => (_jsx(m.section, { variants: staggerContainer(STAGGER.loose), initial: "hidden", ...(first ? { animate: 'show' } : { whileInView: 'show', viewport }), style: {
        paddingTop: first ? 'calc(var(--spacing) * 16)' : `calc(var(--spacing) * ${pad})`,
        paddingBottom: `calc(var(--spacing) * ${pad})`,
        ...(first ? {} : { borderTop: '1px solid var(--color-rule)' }),
    }, children: _jsx("div", { className: sectionInner, children: children }) }));
const About = () => (_jsxs("div", { style: { minHeight: '100svh' }, children: [_jsx(PageMeta, { path: "/about" }), _jsxs(Section, { first: true, pad: 18, children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 6)' }, children: ABOUT_PAGE.eyebrow }), _jsxs("div", { className: "about-split", children: [_jsx("h1", { className: "about-split__heading", style: {
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                                color: 'var(--color-chalk)',
                                letterSpacing: '-0.035em',
                                lineHeight: 1.0,
                                margin: 0,
                                overflow: 'hidden',
                            }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: ABOUT_PAGE.heading }) }), _jsx(m.p, { variants: revealBody, className: "about-split__body", style: {
                                fontSize: 'clamp(var(--text-base), 3.8vw, var(--text-lg))',
                                color: 'var(--color-chalk-2)',
                                lineHeight: 1.75,
                                margin: 0,
                            }, children: ABOUT_PAGE.intro })] })] }), _jsxs(Section, { pad: 28, children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: ABOUT_PAGE.storyEyebrow }), _jsx(Heading, { children: ABOUT_PAGE.storyHeading }), _jsx(Rule, {}), ABOUT_PAGE.story.map((para, i) => i === ABOUT_PAGE.storyEmphasisIndex ? (_jsxs(m.div, { variants: revealBody, className: "about-breakout", children: [_jsx("span", { className: "about-breakout__marker", children: ABOUT_PAGE.storyEmphasisMarker }), _jsx("p", { className: "about-breakout__text", children: para })] }, i)) : (_jsx(m.p, { variants: revealBody, style: {
                        maxWidth: PROSE,
                        fontSize: 'var(--text-base)',
                        color: 'var(--color-chalk-2)',
                        lineHeight: 1.9,
                        margin: i === ABOUT_PAGE.story.length - 1 ? 0 : '0 0 calc(var(--spacing) * 6)',
                    }, children: para }, i)))] }), _jsxs(Section, { pad: 14, children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 4)' }, children: ABOUT_PAGE.timelineLabel }), _jsx(m.ol, { variants: revealBody, className: "about-tape", style: { listStyle: 'none', margin: 0, padding: 0 }, children: ABOUT_PAGE.timeline.map((stop) => (_jsxs("li", { className: `about-tape__stop${'now' in stop && stop.now ? ' about-tape__stop--now' : ''}`, children: [_jsx("span", { className: "about-tape__year", children: stop.year }), _jsx("span", { className: "about-tape__label", children: stop.label })] }, stop.year))) })] }), _jsxs(Section, { pad: 18, children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: ABOUT_PAGE.skillsEyebrow }), _jsx(Heading, { children: ABOUT_PAGE.skillsHeading }), _jsx("dl", { className: "about-stack", children: SKILLS.map((skill, i) => (_jsxs(m.div, { variants: revealCard(i), className: "about-stack__row", children: [_jsx("dt", { className: "about-stack__area", children: skill.title }), _jsx("dd", { style: { margin: 0 }, children: _jsx("ul", { className: "about-stack__tools", children: skill.tags.map((t) => (_jsx("li", { style: chip, children: t.label }, t.label))) }) })] }, skill.id))) })] }), _jsxs(Section, { pad: 18, children: [_jsx(m.p, { variants: revealBody, style: eyebrow, children: ABOUT_PAGE.workEyebrow }), _jsx(Heading, { children: ABOUT_PAGE.workHeading }), _jsx("div", { style: { marginTop: 'calc(var(--spacing) * 10)' }, children: ABOUT_PAGE.values.map((v, i) => (_jsxs(m.div, { variants: revealCard(i), className: "about-numbered-row", children: [_jsx("span", { className: "about-numbered-row__index", "aria-hidden": "true", children: String(i + 1).padStart(2, '0') }), _jsxs("div", { children: [_jsx("p", { style: {
                                            fontFamily: 'var(--font-display)',
                                            fontWeight: 600,
                                            fontSize: 'var(--text-lg)',
                                            color: 'var(--color-chalk)',
                                            margin: '0 0 calc(var(--spacing) * 2)',
                                        }, children: v.title }), _jsx("p", { style: { fontSize: 'var(--text-base)', color: 'var(--color-chalk-2)', lineHeight: 1.6, margin: 0 }, children: v.desc })] })] }, v.title))) })] }), _jsx(Section, { pad: 32, children: _jsxs("div", { style: { textAlign: 'center' }, children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 4)' }, children: ABOUT_PAGE.aheadEyebrow }), _jsx("h2", { style: { ...sectionHeading, overflow: 'hidden', margin: '0 0 calc(var(--spacing) * 8)' }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: ABOUT_PAGE.aheadHeading }) }), _jsx(m.p, { variants: revealBody, style: {
                            maxWidth: '46ch',
                            margin: '0 auto',
                            fontSize: 'var(--text-lg)',
                            color: 'var(--color-chalk-2)',
                            lineHeight: 1.8,
                        }, children: ABOUT_PAGE.ahead }), _jsx(m.div, { variants: revealBody, style: { marginTop: 'calc(var(--spacing) * 10)' }, children: _jsxs(Link, { to: "/contact", style: primaryAction, children: [ABOUT_PAGE.aheadAction, " ", _jsx(ArrowRight, { size: 14, "aria-hidden": "true" })] }) })] }) })] }));
export default About;
