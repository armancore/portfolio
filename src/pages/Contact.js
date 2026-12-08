import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, Download } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import ContactForm from '../components/sections/ContactForm';
import { CONTACT_LINKS, CONTACT_PAGE, CONTACT_SECONDARY, PERSONAL_INFO, RESUME } from '../constants';
import { STAGGER, revealBody, revealCard, revealHeading, revealRule, staggerContainer, viewport, } from '../lib/motion';
import { eyebrow, monoLabel } from '../lib/styles';
const Contact = () => (_jsxs("div", { style: { minHeight: '100svh' }, children: [_jsx(PageMeta, { path: "/contact" }), _jsx(m.section, { variants: staggerContainer(STAGGER.loose, 0.05), initial: "hidden", animate: "show", style: {
                paddingTop: 'calc(var(--spacing) * 16)',
                paddingBottom: 'calc(var(--spacing) * 10)',
            }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.p, { variants: revealBody, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }, children: CONTACT_PAGE.eyebrow }), _jsx("h1", { style: {
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                            color: 'var(--color-chalk)',
                            letterSpacing: '-0.035em',
                            lineHeight: 1.03,
                            margin: '0 0 calc(var(--spacing) * 4)',
                            overflow: 'hidden',
                        }, children: _jsx(m.span, { variants: revealHeading, style: { display: 'block' }, children: CONTACT_PAGE.heading }) }), _jsxs(m.p, { variants: revealBody, style: {
                            fontSize: 'clamp(var(--text-sm), 3.6vw, var(--text-base))',
                            color: 'var(--color-chalk-2)',
                            maxWidth: '62ch',
                            lineHeight: 1.75,
                            margin: 0,
                        }, children: [CONTACT_PAGE.intro, " ", CONTACT_PAGE.introEmail, ' ', _jsx("a", { href: `mailto:${PERSONAL_INFO.email}`, className: "link-quiet", style: { color: 'var(--color-chalk)', textDecoration: 'underline', textUnderlineOffset: '3px' }, children: PERSONAL_INFO.email }), "."] })] }) }), _jsx("section", { style: { paddingBottom: 'calc(var(--spacing) * 25)' }, children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(m.div, { "aria-hidden": "true", variants: revealRule, initial: "hidden", whileInView: "show", viewport: viewport, style: {
                            height: '1px',
                            background: 'var(--color-rule)',
                            transformOrigin: 'left',
                            margin: '0 0 calc(var(--spacing) * 10)',
                        } }), _jsxs("div", { className: "contact-split", children: [_jsx("div", { className: "contact-split__form", children: _jsx(ContactForm, {}) }), _jsxs("aside", { className: "contact-split__direct", children: [_jsx(m.p, { variants: revealBody, initial: "hidden", whileInView: "show", viewport: viewport, style: { ...eyebrow, marginBottom: 'calc(var(--spacing) * 5)' }, children: CONTACT_PAGE.directHeading }), _jsxs("ul", { style: { listStyle: 'none', margin: 0, padding: 0 }, children: [CONTACT_LINKS.map((link, i) => (_jsx(m.li, { variants: revealCard(i), initial: "hidden", whileInView: "show", viewport: viewport, className: "contact-row", children: _jsxs("a", { href: link.href, target: link.href.startsWith('http') ? '_blank' : undefined, rel: link.href.startsWith('http') ? 'noopener noreferrer' : undefined, className: "link-quiet", style: { textDecoration: 'none', display: 'block' }, children: [_jsx("span", { style: {
                                                                display: 'block',
                                                                fontFamily: 'var(--font-mono)',
                                                                fontSize: 'var(--text-sm)',
                                                                color: 'var(--color-chalk)',
                                                                overflowWrap: 'anywhere',
                                                            }, children: link.label }), _jsx("span", { style: { ...monoLabel, display: 'block', marginTop: 'calc(var(--spacing))' }, children: link.sublabel })] }) }, link.label))), _jsxs(m.li, { variants: revealCard(CONTACT_LINKS.length), initial: "hidden", whileInView: "show", viewport: viewport, className: "contact-row", children: [_jsx("span", { style: {
                                                            display: 'block',
                                                            fontFamily: 'var(--font-mono)',
                                                            fontSize: 'var(--text-sm)',
                                                            color: 'var(--color-chalk)',
                                                        }, children: RESUME.contactLabel }), _jsx("span", { style: { ...monoLabel, display: 'block', marginTop: 'calc(var(--spacing))' }, children: RESUME.contactSublabel }), _jsxs("span", { style: {
                                                            display: 'flex',
                                                            flexWrap: 'wrap',
                                                            gap: 'calc(var(--spacing) * 5)',
                                                            marginTop: 'calc(var(--spacing) * 3)',
                                                        }, children: [_jsxs("a", { href: RESUME.file, download: RESUME.downloadName, className: "link-quiet", style: { fontSize: 'var(--text-sm)', display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 1.5)' }, children: [_jsx(Download, { size: 13, "aria-hidden": "true" }), " ", RESUME.contactDownload] }), _jsxs("a", { href: RESUME.file, target: "_blank", rel: "noopener", className: "link-quiet", style: { fontSize: 'var(--text-sm)', display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 1.5)' }, children: [RESUME.view, " ", _jsx(ArrowUpRight, { size: 13, "aria-hidden": "true" })] })] })] })] }), _jsxs(m.p, { variants: revealBody, initial: "hidden", whileInView: "show", viewport: viewport, style: { ...monoLabel, marginTop: 'calc(var(--spacing) * 5)' }, children: [CONTACT_PAGE.alsoOn, ' ', CONTACT_SECONDARY.map((s, i) => (_jsxs(React.Fragment, { children: [i > 0 ? ' · ' : '', _jsx("a", { href: s.href, target: "_blank", rel: "noopener noreferrer", className: "link-quiet", children: s.label })] }, s.label)))] })] })] })] }) })] }));
export default Contact;
