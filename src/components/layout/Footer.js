import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Facebook, Instagram } from 'lucide-react';
import { m } from 'motion/react';
import { NAV_COPY, NAV_LINKS, SOCIAL_LINKS, PERSONAL_INFO, FOOTER_COPY, RESUME } from '../../constants';
import ArmanLogo from './ArmanLogo';
import { STAGGER, revealBody, staggerContainer, viewport } from '../../lib/motion';
const iconMap = {
    Github,
    Linkedin,
    Facebook,
    Instagram,
};
const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
};
const Footer = () => {
    const year = new Date().getFullYear();
    return (_jsx("footer", { className: "footer", children: _jsxs(m.div, { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", variants: staggerContainer(STAGGER.tight), initial: "hidden", whileInView: "show", viewport: viewport, children: [_jsxs(m.div, { variants: revealBody, className: "footer-top", children: [_jsxs("div", { className: "footer-identity", children: [_jsx(Link, { to: "/", className: "footer-wordmark", children: _jsx(ArmanLogo, { name: NAV_COPY.wordmark, collapseAfter: Infinity }) }), _jsx("p", { className: "footer-blurb", children: FOOTER_COPY.blurb })] }), _jsxs("nav", { "aria-label": FOOTER_COPY.navLabel, children: [_jsx("p", { className: "footer-heading", children: FOOTER_COPY.pagesHeading }), _jsx("div", { className: "footer-stack", children: NAV_LINKS.map((link) => (_jsx(Link, { to: link.path, className: "footer-link", children: link.label }, link.path))) })] }), _jsxs("nav", { "aria-label": FOOTER_COPY.socialLabel, children: [_jsx("p", { className: "footer-heading", children: FOOTER_COPY.socialHeading }), _jsx("div", { className: "footer-stack", children: SOCIAL_LINKS.map((social) => {
                                        const Icon = iconMap[social.icon];
                                        return (_jsxs("a", { href: social.url, target: "_blank", rel: "noopener noreferrer", className: "footer-link", children: [Icon ? _jsx(Icon, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }) : null, social.label, _jsx(ArrowUpRight, { className: "footer-link__out", size: 12, strokeWidth: 1.5, "aria-hidden": "true" })] }, social.label));
                                    }) })] }), _jsxs("div", { className: "footer-col--contact", children: [_jsx("p", { className: "footer-heading", children: FOOTER_COPY.contactHeading }), _jsxs("div", { className: "footer-stack", children: [_jsx("a", { href: `mailto:${PERSONAL_INFO.email}`, className: "footer-email", children: PERSONAL_INFO.email }), _jsx("p", { className: "footer-place", children: PERSONAL_INFO.location }), _jsxs("a", { href: RESUME.file, download: RESUME.downloadName, className: "footer-link", children: [_jsx(Download, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }), RESUME.download] })] })] })] }), _jsxs(m.div, { variants: revealBody, className: "footer-baseline", children: [_jsxs("p", { children: ["\u00A9 ", year, " ", PERSONAL_INFO.name] }), _jsxs("button", { type: "button", className: "footer-top-link", onClick: scrollToTop, children: [FOOTER_COPY.backToTop, _jsx(ArrowUp, { size: 12, strokeWidth: 1.5, "aria-hidden": "true" })] })] })] }) }));
};
export default Footer;
