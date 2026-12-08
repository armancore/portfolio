import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import NetworkBackground from './components/layout/NetworkBackground';
import { DURATION, EASE } from './lib/motion';
import useDeviceProfile from './hooks/useDeviceProfile';
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (_jsx("div", { style: {
                    minHeight: '60vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-chalk-2)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    textAlign: 'center',
                    padding: '48px 24px',
                }, children: _jsxs("div", { children: [_jsx("p", { style: { color: 'var(--color-chalk)', fontWeight: 500, marginBottom: '8px' }, children: "Something went wrong." }), _jsx("p", { children: "Please refresh the page or try again later." })] }) }));
        }
        return this.props.children;
    }
}
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const lazyPages = { Home, About, Projects, ProjectDetail, Contact, NotFound };
const RouteFallback = () => (_jsx("div", { "aria-hidden": "true", style: {
        minHeight: '100svh',
    } }));
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);
    return null;
};
const AppContent = ({ pages }) => {
    const location = useLocation();
    const routes = (_jsxs(Routes, { location: location, children: [_jsx(Route, { path: "/", element: _jsx(pages.Home, {}) }), _jsx(Route, { path: "/about", element: _jsx(pages.About, {}) }), _jsx(Route, { path: "/projects", element: _jsx(pages.Projects, {}) }), _jsx(Route, { path: "/projects/:slug", element: _jsx(pages.ProjectDetail, {}) }), _jsx(Route, { path: "/contact", element: _jsx(pages.Contact, {}) }), _jsx(Route, { path: "*", element: _jsx(pages.NotFound, {}) })] }));
    const routeTree = _jsx(Suspense, { fallback: _jsx(RouteFallback, {}), children: routes });
    const device = useDeviceProfile();
    const performanceMode = device.reducedMotion || device.narrowViewport || device.coarsePointer || device.saveData;
    return (_jsx(LazyMotion, { features: domAnimation, strict: true, children: _jsxs("div", { className: "min-h-svh bg-void text-chalk-2 relative", children: [_jsx(ScrollToTop, {}), _jsx(NetworkBackground, {}), _jsx("a", { className: "skip-link", href: "#main", children: "Skip to content" }), _jsxs("div", { style: { position: 'relative', zIndex: 2 }, children: [_jsx(Navbar, {}), _jsx("main", { id: "main", children: _jsx(ErrorBoundary, { children: _jsx(AnimatePresence, { mode: "wait", initial: false, children: _jsx(m.div, { "data-route-transition": true, initial: performanceMode ? false : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: performanceMode
                                            ? { opacity: 1, transition: { duration: 0 } }
                                            : { opacity: 0, y: -8, transition: { duration: DURATION.exit, ease: EASE } }, transition: performanceMode ? { duration: 0 } : { duration: DURATION.move, ease: EASE }, children: routeTree }, location.pathname) }) }) }), _jsx(Footer, {})] })] }) }));
};
const App = ({ pages = lazyPages } = {}) => (_jsx(AppContent, { pages: pages }));
export default App;
