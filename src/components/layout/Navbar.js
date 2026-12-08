import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { Menu, X } from 'lucide-react';
import useScrolled from '../../hooks/useScrolled';
import ThemeToggle from './ThemeToggle';
import ArmanLogo from './ArmanLogo';
import { NAV_LINKS, NAV_COPY } from '../../constants';
import { DURATION, EASE } from '../../lib/motion';
const SHEET_ID = 'nav-sheet';
const Navbar = () => {
    const scrolled = useScrolled(80);
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const toggleRef = useRef(null);
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);
    useEffect(() => {
        if (!isMenuOpen)
            return undefined;
        const root = document.documentElement;
        const previousRoot = root.style.overflow;
        const previousBody = document.body.style.overflow;
        const restoreTo = window.scrollY;
        root.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        return () => {
            root.style.overflow = previousRoot;
            document.body.style.overflow = previousBody;
            window.scrollTo({ top: restoreTo, behavior: 'instant' });
        };
    }, [isMenuOpen]);
    useEffect(() => {
        if (!isMenuOpen)
            return undefined;
        const header = headerRef.current;
        if (!header)
            return undefined;
        const focusables = () => Array.from(header.querySelectorAll('a[href], button:not([disabled])')).filter((element) => element.offsetParent !== null);
        const sheet = header.querySelector(`#${SHEET_ID}`);
        const firstInSheet = sheet?.querySelector('a[href]');
        (firstInSheet ?? toggleRef.current)?.focus();
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setIsMenuOpen(false);
                toggleRef.current?.focus();
                return;
            }
            if (event.key !== 'Tab')
                return;
            const items = focusables();
            if (items.length === 0)
                return;
            const first = items[0];
            const last = items[items.length - 1];
            const active = document.activeElement;
            if (event.shiftKey && (active === first || !header.contains(active))) {
                event.preventDefault();
                last.focus();
            }
            else if (!event.shiftKey && (active === last || !header.contains(active))) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isMenuOpen]);
    const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
    return (_jsxs("header", { ref: headerRef, className: "nav-bar", "data-scrolled": scrolled || undefined, "data-menu-open": isMenuOpen || undefined, children: [_jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "nav-row", children: [_jsx(Link, { to: "/", className: "nav-wordmark", children: _jsx(ArmanLogo, { name: NAV_COPY.wordmark }) }), _jsx("nav", { className: "nav-links", "aria-label": NAV_COPY.primaryLabel, children: NAV_LINKS.map((link) => (_jsx(Link, { to: link.path, className: "nav-link", "data-active": isActive(link.path) || undefined, "aria-current": isActive(link.path) ? 'page' : undefined, children: link.label }, link.path))) }), _jsxs("div", { className: "nav-actions", children: [_jsx(Link, { to: "/contact", className: "nav-cta", children: NAV_COPY.cta }), _jsx(ThemeToggle, { className: "nav-actions__theme" }), _jsx("button", { ref: toggleRef, type: "button", className: "nav-toggle", onClick: () => setIsMenuOpen((open) => !open), "aria-label": isMenuOpen ? NAV_COPY.closeMenu : NAV_COPY.openMenu, "aria-expanded": isMenuOpen, "aria-controls": SHEET_ID, children: isMenuOpen ? _jsx(X, { size: 20, "aria-hidden": "true" }) : _jsx(Menu, { size: 20, "aria-hidden": "true" }) })] })] }) }), _jsx(AnimatePresence, { children: isMenuOpen && (_jsxs(m.div, { id: SHEET_ID, className: "nav-sheet", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: DURATION.move, ease: EASE }, children: [_jsx("nav", { "aria-label": NAV_COPY.mobileLabel, children: NAV_LINKS.map((link, index) => (_jsxs(Link, { to: link.path, className: "nav-sheet__link", "data-active": isActive(link.path) || undefined, "aria-current": isActive(link.path) ? 'page' : undefined, onClick: () => setIsMenuOpen(false), children: [_jsx("span", { children: link.label }), _jsx("span", { className: "nav-sheet__index", "aria-hidden": "true", children: String(index + 1).padStart(2, '0') })] }, link.path))) }), _jsx(Link, { to: "/contact", className: "nav-sheet__cta", onClick: () => setIsMenuOpen(false), children: NAV_COPY.cta })] })) })] }));
};
export default Navbar;
