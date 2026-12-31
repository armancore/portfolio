import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import type { Variants } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import NetworkBackground from './components/layout/NetworkBackground';
import { DURATION, EASE } from './lib/motion';
import useDeviceProfile from './hooks/useDeviceProfile';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-chalk-2)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            textAlign: 'center',
            padding: '48px 24px',
          }}
        >
          <div>
            <p style={{ color: 'var(--color-chalk)', fontWeight: 500, marginBottom: '8px' }}>
              Something went wrong.
            </p>
            <p>Please refresh the page or try again later.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
// The page transition mounts the next page outside the router's transition, so a page that suspends
// shows the blank fallback and the footer jumps. React.lazy suspends on first render even when its
// code is already downloaded, so once a page is preloaded it renders directly instead.
const lazyPage = (load: () => Promise<{ default: React.ComponentType }>) => {
  let loaded: React.ComponentType | null = null;
  const preload = () =>
    load().then((module) => {
      loaded = module.default;
      return module;
    });
  const Lazy = lazy(preload);
  // Picked once per mount, so a page hydrated through Lazy never swaps type and remounts.
  const Page = () => {
    const [Impl] = useState<React.ComponentType>(() => loaded ?? Lazy);
    return <Impl />;
  };
  return { Page, preload };
};

const home = lazyPage(() => import('./pages/Home'));
const about = lazyPage(() => import('./pages/About'));
const projects = lazyPage(() => import('./pages/Projects'));
const projectDetail = lazyPage(() => import('./pages/ProjectDetail'));
const contact = lazyPage(() => import('./pages/Contact'));
const notFound = lazyPage(() => import('./pages/NotFound'));
const allPages = [home, about, projects, projectDetail, contact, notFound];

const usePreloadPages = () => {
  useEffect(() => {
    const preloadAll = () => {
      for (const page of allPages) {
        page.preload().catch(() => {
          // Offline or a failed chunk: the page still loads on demand when visited.
        });
      }
    };
    const hasIdleCallback = typeof window.requestIdleCallback === 'function';
    const id = hasIdleCallback
      ? window.requestIdleCallback(preloadAll, { timeout: 3000 })
      : window.setTimeout(preloadAll, 1500);
    return () => {
      if (hasIdleCallback) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);
};

export type PageComponents = {
  Home: React.ComponentType;
  About: React.ComponentType;
  Projects: React.ComponentType;
  ProjectDetail: React.ComponentType;
  Contact: React.ComponentType;
  NotFound: React.ComponentType;
};

export type AppProps = {
  pages: PageComponents;
};

const lazyPages: PageComponents = {
  Home: home.Page,
  About: about.Page,
  Projects: projects.Page,
  ProjectDetail: projectDetail.Page,
  Contact: contact.Page,
  NotFound: notFound.Page,
};

const RouteFallback = () => (
  <div
    aria-hidden="true"
    style={{
      minHeight: '100svh',
    }}
  />
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

// A variant, not a plain prop: the leaving page keeps its old props and only reads `custom` fresh.
const pageExit: Variants = {
  exit: (instant: boolean) =>
    instant
      ? { opacity: 1, transition: { duration: 0 } }
      : { opacity: 0, y: -8, transition: { duration: DURATION.exit, ease: EASE } },
};

const AppContent = ({ pages }: AppProps) => {
  const location = useLocation();
  const navigationType = useNavigationType();
  usePreloadPages();
  const routes = (
    <Routes location={location}>
      <Route path="/" element={<pages.Home />} />
      <Route path="/about" element={<pages.About />} />
      <Route path="/projects" element={<pages.Projects />} />
      <Route path="/projects/:slug" element={<pages.ProjectDetail />} />
      <Route path="/contact" element={<pages.Contact />} />
      <Route path="*" element={<pages.NotFound />} />
    </Routes>
  );
  const routeTree = <Suspense fallback={<RouteFallback />}>{routes}</Suspense>;
  const device = useDeviceProfile();
  const performanceMode =
    device.reducedMotion || device.narrowViewport || device.coarsePointer || device.saveData;
  // Back and Forward swap at once, so the browser restores the scroll position on the right page.
  const instantExit = performanceMode || navigationType === 'POP';

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="min-h-svh bg-void text-chalk-2 relative">
        <ScrollToTop />
        <NetworkBackground animated={device.motionAllowed} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Navbar />
          <main id="main">
            {/* Same wrapper on every device so hydration keeps the prerendered tree; performance mode only drops the animation. */}
            <AnimatePresence mode="wait" initial={false} custom={instantExit}>
              <m.div
                key={location.pathname}
                data-route-transition
                initial={performanceMode ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                variants={pageExit}
                custom={instantExit}
                exit="exit"
                transition={performanceMode ? { duration: 0 } : { duration: DURATION.move, ease: EASE }}
              >
                {/* Inside the keyed page, so an error clears when the visitor opens another page. */}
                <ErrorBoundary>{routeTree}</ErrorBoundary>
              </m.div>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </div>
    </LazyMotion>
  );
};

const App = ({ pages = lazyPages }: Partial<AppProps> = {}) => (
  <AppContent pages={pages} />
);

export default App;
